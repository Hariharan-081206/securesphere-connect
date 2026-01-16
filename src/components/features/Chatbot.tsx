import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/contexts/LanguageContext';
import { ChatMessage } from '@/types';
import { chatbotResponses } from '@/services/mockData';
import { cn } from '@/lib/utils';

export function Chatbot() {
  const { currentLanguage, t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Send greeting on mount
    const greeting: ChatMessage = {
      id: 'greeting',
      content: chatbotResponses[currentLanguage.code]?.greeting || chatbotResponses.en.greeting,
      sender: 'bot',
      timestamp: new Date(),
      language: currentLanguage.code,
    };
    setMessages([greeting]);
  }, [currentLanguage.code]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    const lang = currentLanguage.code;
    const responses = chatbotResponses[lang] || chatbotResponses.en;

    if (lowerMessage.includes('complaint') || lowerMessage.includes('file') || lowerMessage.includes('report')) {
      return responses.complaint_help;
    }
    if (lowerMessage.includes('privacy') || lowerMessage.includes('secure') || lowerMessage.includes('anonymous')) {
      return responses.privacy;
    }
    if (lowerMessage.includes('status') || lowerMessage.includes('check') || lowerMessage.includes('track')) {
      return responses.status;
    }
    if (lowerMessage.includes('document') || lowerMessage.includes('upload') || lowerMessage.includes('file')) {
      return responses.documents;
    }
    return responses.default;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      content: input,
      sender: 'user',
      timestamp: new Date(),
      language: currentLanguage.code,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const botResponse: ChatMessage = {
      id: `bot-${Date.now()}`,
      content: getBotResponse(input),
      sender: 'bot',
      timestamp: new Date(),
      language: currentLanguage.code,
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, botResponse]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Card variant="cyber" className="flex flex-col h-[600px]">
      {/* Chat Header */}
      <div className="p-4 border-b border-border/50 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center pulse-secure">
          <Bot className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">CyberShield Assistant</h3>
          <p className="text-xs text-muted-foreground">
            {currentLanguage.nativeName} • Always here to help
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex gap-3 animate-fade-in',
                message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              )}
            >
              <div
                className={cn(
                  'h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0',
                  message.sender === 'user'
                    ? 'bg-primary/20'
                    : 'bg-gradient-to-br from-primary to-accent'
                )}
              >
                {message.sender === 'user' ? (
                  <User className="h-4 w-4 text-primary" />
                ) : (
                  <Bot className="h-4 w-4 text-primary-foreground" />
                )}
              </div>
              <div
                className={cn(
                  'max-w-[75%] px-4 py-3',
                  message.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'
                )}
              >
                <p className="text-sm">{message.content}</p>
                <span className="text-[10px] opacity-60 mt-1 block">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3 animate-fade-in">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="chat-bubble-bot px-4 py-3">
                <div className="flex gap-1">
                  <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 border-t border-border/50">
        <div className="flex gap-2">
          <Input
            variant="secure"
            placeholder={t('chat.placeholder')}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button
            variant="cyber"
            size="icon"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
          >
            {isTyping ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}
