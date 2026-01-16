import { User, Complaint, AccessRequest, ChatMessage } from '@/types';

// Mock Users - Replace with actual blockchain/backend authentication
export const mockUsers: User[] = [
  {
    id: 'user-001',
    email: 'citizen@example.com',
    role: 'citizen',
    name: 'John Citizen',
    blockchainAddress: '0x1234567890abcdef1234567890abcdef12345678',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'police-001',
    email: 'officer@police.gov',
    role: 'police',
    name: 'Officer Sharma',
    blockchainAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
    createdAt: new Date('2024-01-10'),
  },
  {
    id: 'official-001',
    email: 'official@police.gov',
    role: 'official',
    name: 'Deputy Commissioner Singh',
    blockchainAddress: '0x567890abcdef1234567890abcdef123456789012',
    createdAt: new Date('2024-01-05'),
  },
];

// Mock Complaints - Replace with blockchain data
export const mockComplaints: Complaint[] = [
  {
    id: 'complaint-001',
    blockchainTxHash: '0x8f7d9c2b1a0e3f4d5c6b7a8e9f0d1c2b3a4e5f6d7c8b9a0e1f2d3c4b5a6e7f8d9',
    userId: 'user-001',
    category: 'phishing',
    title: 'Phishing Email from Fake Bank',
    description: 'Received a fraudulent email claiming to be from my bank asking for account credentials. The email contained a link to a fake website.',
    incidentDate: new Date('2024-01-20'),
    status: 'under_review',
    documents: [
      {
        id: 'doc-001',
        name: 'phishing_email_screenshot.png',
        type: 'image/png',
        size: 245000,
        hash: '0xabc123def456789...',
        uploadedAt: new Date('2024-01-21'),
      },
    ],
    createdAt: new Date('2024-01-21'),
    updatedAt: new Date('2024-01-22'),
    assignedOfficerId: 'police-001',
    accessGranted: true,
  },
  {
    id: 'complaint-002',
    blockchainTxHash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    userId: 'user-001',
    category: 'online_fraud',
    title: 'Online Shopping Fraud',
    description: 'Paid for a product on an e-commerce website but never received it. Seller has disappeared and website is no longer accessible.',
    incidentDate: new Date('2024-01-18'),
    status: 'pending',
    documents: [
      {
        id: 'doc-002',
        name: 'payment_receipt.pdf',
        type: 'application/pdf',
        size: 125000,
        hash: '0xdef789abc123456...',
        uploadedAt: new Date('2024-01-19'),
      },
      {
        id: 'doc-003',
        name: 'chat_history.pdf',
        type: 'application/pdf',
        size: 89000,
        hash: '0x456789def123abc...',
        uploadedAt: new Date('2024-01-19'),
      },
    ],
    createdAt: new Date('2024-01-19'),
    updatedAt: new Date('2024-01-19'),
    accessGranted: false,
    accessRequestedBy: ['police-001'],
  },
  {
    id: 'complaint-003',
    blockchainTxHash: '0x9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d',
    userId: 'user-002',
    category: 'identity_theft',
    title: 'Social Media Account Hacked',
    description: 'My social media account was compromised and used to send malicious messages to my contacts.',
    incidentDate: new Date('2024-01-15'),
    status: 'resolved',
    documents: [],
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-25'),
    assignedOfficerId: 'police-001',
    accessGranted: true,
  },
];

// Mock Access Requests
export const mockAccessRequests: AccessRequest[] = [
  {
    id: 'req-001',
    complaintId: 'complaint-002',
    requesterId: 'police-001',
    requesterRole: 'police',
    requesterName: 'Officer Sharma',
    status: 'pending',
    requestedAt: new Date('2024-01-20'),
  },
];

// Mock Chat Responses for the chatbot
export const chatbotResponses: Record<string, Record<string, string>> = {
  en: {
    greeting: "Hello! I'm your CyberShield Assistant. How can I help you today?",
    complaint_help: "To file a complaint, go to 'My Complaints' and click 'File New Complaint'. You'll need to provide details about the incident and upload any relevant documents.",
    privacy: "Your privacy is protected using blockchain technology. Your personal details are encrypted and only accessible with your explicit permission.",
    status: "You can check the status of your complaints in the 'My Complaints' section. Each complaint shows its current status and any updates from the investigating officer.",
    documents: "Supported document types include: PDF, images (PNG, JPG), and text files. All documents are securely stored on the blockchain.",
    default: "I'm here to help with cyber crime complaints. You can ask me about filing complaints, checking status, document requirements, or privacy protection.",
  },
  hi: {
    greeting: "नमस्ते! मैं आपका साइबरशील्ड सहायक हूं। मैं आज आपकी कैसे मदद कर सकता हूं?",
    complaint_help: "शिकायत दर्ज करने के लिए, 'मेरी शिकायतें' पर जाएं और 'नई शिकायत दर्ज करें' पर क्लिक करें।",
    privacy: "आपकी गोपनीयता ब्लॉकचेन तकनीक का उपयोग करके सुरक्षित है।",
    status: "आप 'मेरी शिकायतें' अनुभाग में अपनी शिकायतों की स्थिति देख सकते हैं।",
    documents: "समर्थित दस्तावेज़ प्रकारों में शामिल हैं: PDF, छवियां (PNG, JPG), और टेक्स्ट फ़ाइलें।",
    default: "मैं साइबर अपराध शिकायतों में मदद करने के लिए यहां हूं।",
  },
  ta: {
    greeting: "வணக்கம்! நான் உங்கள் சைபர்ஷீல்ட் உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
    complaint_help: "புகாரைத் தாக்கல் செய்ய, 'எனது புகார்கள்' க்குச் சென்று 'புதிய புகார் தாக்கல்' என்பதைக் கிளிக் செய்யவும்.",
    privacy: "உங்கள் தனியுரிமை பிளாக்செயின் தொழில்நுட்பத்தைப் பயன்படுத்தி பாதுகாக்கப்படுகிறது.",
    status: "'எனது புகார்கள்' பிரிவில் உங்கள் புகார்களின் நிலையை நீங்கள் சரிபார்க்கலாம்.",
    documents: "ஆதரிக்கப்படும் ஆவண வகைகள்: PDF, படங்கள் (PNG, JPG), மற்றும் உரை கோப்புகள்.",
    default: "சைபர் குற்ற புகார்களுக்கு உதவ நான் இங்கே இருக்கிறேன்.",
  },
};
