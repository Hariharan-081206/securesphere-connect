import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Chatbot } from '@/components/features/Chatbot';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ChatbotPage() {
  const { t } = useLanguage();

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('nav.chatbot')}
          </h1>
          <p className="text-muted-foreground">
            Get help with filing complaints, understanding the process, or any other questions.
            The assistant supports multiple languages.
          </p>
        </div>
        <Chatbot />
      </div>
    </DashboardLayout>
  );
}
