// User and Authentication Types
export type UserRole = 'citizen' | 'police' | 'official';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  blockchainAddress?: string;
  createdAt: Date;
}

// Complaint Types
export type ComplaintStatus = 'pending' | 'under_review' | 'approved' | 'rejected' | 'resolved';
export type ComplaintCategory = 
  | 'phishing'
  | 'identity_theft'
  | 'online_fraud'
  | 'cyberbullying'
  | 'hacking'
  | 'ransomware'
  | 'data_breach'
  | 'other';

export interface ComplaintDocument {
  id: string;
  name: string;
  type: string;
  size: number;
  hash: string; // Blockchain hash
  uploadedAt: Date;
}

export interface Complaint {
  id: string;
  blockchainTxHash: string;
  userId: string;
  category: ComplaintCategory;
  title: string;
  description: string;
  incidentDate: Date;
  status: ComplaintStatus;
  documents: ComplaintDocument[];
  createdAt: Date;
  updatedAt: Date;
  assignedOfficerId?: string;
  accessGranted: boolean;
  accessRequestedBy?: string[];
}

// Access Request Types
export interface AccessRequest {
  id: string;
  complaintId: string;
  requesterId: string;
  requesterRole: UserRole;
  requesterName: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: Date;
  respondedAt?: Date;
}

// Chat Types
export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  language?: string;
}

// Language Support
export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
];

// Category Labels
export const COMPLAINT_CATEGORIES: Record<ComplaintCategory, string> = {
  phishing: 'Phishing Attack',
  identity_theft: 'Identity Theft',
  online_fraud: 'Online Fraud',
  cyberbullying: 'Cyberbullying',
  hacking: 'Hacking',
  ransomware: 'Ransomware',
  data_breach: 'Data Breach',
  other: 'Other',
};

// Status Labels
export const STATUS_LABELS: Record<ComplaintStatus, string> = {
  pending: 'Pending',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
  resolved: 'Resolved',
};
