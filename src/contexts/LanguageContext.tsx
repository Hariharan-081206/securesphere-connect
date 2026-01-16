import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language, SUPPORTED_LANGUAGES } from '@/types';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (code: string) => void;
  t: (key: string) => string;
}

// Translation dictionary - expandable
const translations: Record<string, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.complaints': 'My Complaints',
    'nav.chatbot': 'Help Assistant',
    'nav.settings': 'Settings',
    'nav.logout': 'Logout',
    'landing.title': 'CyberShield',
    'landing.subtitle': 'Secure Anonymous Complaint Portal',
    'landing.description': 'Report cyber crimes securely using blockchain technology. Your identity remains protected.',
    'landing.citizen': 'Citizen Portal',
    'landing.police': 'Police Portal',
    'landing.official': 'Officials Portal',
    'login.email': 'Email Address',
    'login.password': 'Password',
    'login.submit': 'Secure Login',
    'complaint.new': 'File New Complaint',
    'complaint.category': 'Category',
    'complaint.title': 'Title',
    'complaint.description': 'Description',
    'complaint.date': 'Incident Date',
    'complaint.documents': 'Upload Documents',
    'complaint.submit': 'Submit Complaint',
    'chat.placeholder': 'Type your question...',
    'chat.send': 'Send',
  },
  hi: {
    'nav.home': 'होम',
    'nav.complaints': 'मेरी शिकायतें',
    'nav.chatbot': 'सहायता सहायक',
    'nav.settings': 'सेटिंग्स',
    'nav.logout': 'लॉग आउट',
    'landing.title': 'साइबरशील्ड',
    'landing.subtitle': 'सुरक्षित गुमनाम शिकायत पोर्टल',
    'landing.description': 'ब्लॉकचेन तकनीक का उपयोग करके साइबर अपराधों की सुरक्षित रिपोर्ट करें। आपकी पहचान सुरक्षित रहती है।',
    'landing.citizen': 'नागरिक पोर्टल',
    'landing.police': 'पुलिस पोर्टल',
    'landing.official': 'अधिकारी पोर्टल',
    'login.email': 'ईमेल पता',
    'login.password': 'पासवर्ड',
    'login.submit': 'सुरक्षित लॉगिन',
    'complaint.new': 'नई शिकायत दर्ज करें',
    'complaint.category': 'श्रेणी',
    'complaint.title': 'शीर्षक',
    'complaint.description': 'विवरण',
    'complaint.date': 'घटना की तारीख',
    'complaint.documents': 'दस्तावेज़ अपलोड करें',
    'complaint.submit': 'शिकायत जमा करें',
    'chat.placeholder': 'अपना प्रश्न लिखें...',
    'chat.send': 'भेजें',
  },
  ta: {
    'nav.home': 'முகப்பு',
    'nav.complaints': 'எனது புகார்கள்',
    'nav.chatbot': 'உதவி உதவியாளர்',
    'nav.settings': 'அமைப்புகள்',
    'nav.logout': 'வெளியேறு',
    'landing.title': 'சைபர்ஷீல்ட்',
    'landing.subtitle': 'பாதுகாப்பான அநாமதேய புகார் போர்டல்',
    'landing.description': 'பிளாக்செயின் தொழில்நுட்பத்தைப் பயன்படுத்தி சைபர் குற்றங்களை பாதுகாப்பாக புகாரளிக்கவும்.',
    'landing.citizen': 'குடிமக்கள் போர்டல்',
    'landing.police': 'காவல்துறை போர்டல்',
    'landing.official': 'அதிகாரிகள் போர்டல்',
    'login.email': 'மின்னஞ்சல் முகவரி',
    'login.password': 'கடவுச்சொல்',
    'login.submit': 'பாதுகாப்பான உள்நுழைவு',
    'complaint.new': 'புதிய புகார் தாக்கல் செய்',
    'complaint.category': 'வகை',
    'complaint.title': 'தலைப்பு',
    'complaint.description': 'விளக்கம்',
    'complaint.date': 'சம்பவ தேதி',
    'complaint.documents': 'ஆவணங்களை பதிவேற்றவும்',
    'complaint.submit': 'புகார் சமர்ப்பி',
    'chat.placeholder': 'உங்கள் கேள்வியை தட்டச்சு செய்க...',
    'chat.send': 'அனுப்பு',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(SUPPORTED_LANGUAGES[0]);

  const setLanguage = (code: string) => {
    const language = SUPPORTED_LANGUAGES.find(l => l.code === code);
    if (language) {
      setCurrentLanguage(language);
    }
  };

  const t = (key: string): string => {
    const langTranslations = translations[currentLanguage.code] || translations.en;
    return langTranslations[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
