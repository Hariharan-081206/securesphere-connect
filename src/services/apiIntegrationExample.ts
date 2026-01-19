/**
 * API Integration Example
 *
 * This file shows how to integrate the API service with your existing code.
 * Replace the mock implementations in blockchainService.ts with these real API calls.
 */

import { apiGet, apiPost, apiPut, apiDelete, apiUpload } from './api';
import { Complaint, AccessRequest } from '@/types';

// ============================================
// Example 1: Authentication
// ============================================

interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

export async function loginUser(email: string, password: string): Promise<LoginResponse> {
  const response = await apiPost<LoginResponse>('/api/auth/login', {
    email,
    password,
  });

  // Store the token for future requests
  if (response.token) {
    localStorage.setItem('authToken', response.token);
  }

  return response;
}

export async function registerUser(userData: {
  email: string;
  password: string;
  name: string;
  role: string;
}): Promise<LoginResponse> {
  const response = await apiPost<LoginResponse>('/api/auth/register', userData);

  if (response.token) {
    localStorage.setItem('authToken', response.token);
  }

  return response;
}

export async function getCurrentUser() {
  return apiGet<LoginResponse['user']>('/api/auth/me');
}

export async function logoutUser() {
  await apiGet('/api/auth/logout');
  localStorage.removeItem('authToken');
}

// ============================================
// Example 2: Complaints
// ============================================

interface SubmitComplaintData {
  title: string;
  description: string;
  category: string;
  documents?: File[];
}

interface ComplaintResponse {
  success: boolean;
  complaint: Complaint;
  message: string;
}

export async function submitComplaint(data: SubmitComplaintData): Promise<ComplaintResponse> {
  // If there are documents, use FormData for file upload
  if (data.documents && data.documents.length > 0) {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('category', data.category);

    data.documents.forEach((file) => {
      formData.append('documents', file);
    });

    return apiUpload<ComplaintResponse>('/api/complaints', formData);
  }

  // Otherwise, use regular JSON POST
  return apiPost<ComplaintResponse>('/api/complaints', {
    title: data.title,
    description: data.description,
    category: data.category,
  });
}

export async function getUserComplaintsFromAPI(userId: string): Promise<Complaint[]> {
  return apiGet<Complaint[]>(`/api/complaints/user/${userId}`);
}

export async function getAllComplaintsFromAPI(): Promise<Complaint[]> {
  return apiGet<Complaint[]>('/api/complaints');
}

export async function getComplaintById(complaintId: string): Promise<Complaint> {
  return apiGet<Complaint>(`/api/complaints/${complaintId}`);
}

export async function updateComplaintStatusAPI(
  complaintId: string,
  status: string
): Promise<{ success: boolean; message: string }> {
  return apiPut<{ success: boolean; message: string }>(
    `/api/complaints/${complaintId}`,
    { status }
  );
}

// ============================================
// Example 3: Access Requests
// ============================================

export async function requestAccessAPI(
  complaintId: string
): Promise<{ success: boolean; requestId: string }> {
  return apiPost<{ success: boolean; requestId: string }>(
    '/api/complaints/access-request',
    { complaintId }
  );
}

export async function getAccessRequestsAPI(): Promise<AccessRequest[]> {
  return apiGet<AccessRequest[]>('/api/complaints/access-requests');
}

export async function respondToAccessRequestAPI(
  requestId: string,
  approved: boolean
): Promise<{ success: boolean; message: string }> {
  return apiPut<{ success: boolean; message: string }>(
    `/api/complaints/access-request/${requestId}`,
    { approved }
  );
}

// ============================================
// Example 4: File Upload
// ============================================

interface DocumentUploadResponse {
  success: boolean;
  documentId: string;
  hash: string;
  url: string;
}

export async function uploadEvidence(file: File): Promise<DocumentUploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  return apiUpload<DocumentUploadResponse>('/api/complaints/evidence', formData);
}

// ============================================
// Example 5: Error Handling
// ============================================

export async function safeApiCall<T>(
  apiFunction: () => Promise<T>,
  errorMessage = 'An error occurred'
): Promise<{ data?: T; error?: string }> {
  try {
    const data = await apiFunction();
    return { data };
  } catch (error) {
    console.error(errorMessage, error);
    return {
      error: error instanceof Error ? error.message : errorMessage,
    };
  }
}

// Usage example:
// const { data, error } = await safeApiCall(
//   () => getUserComplaintsFromAPI(userId),
//   'Failed to fetch complaints'
// );
//
// if (error) {
//   toast.error('Error', { description: error });
// } else {
//   setComplaints(data || []);
// }

// ============================================
// Example 6: Using with React Query
// ============================================

// In your component:
// import { useQuery, useMutation } from '@tanstack/react-query';
//
// const { data: complaints, isLoading } = useQuery({
//   queryKey: ['complaints', userId],
//   queryFn: () => getUserComplaintsFromAPI(userId),
// });
//
// const submitMutation = useMutation({
//   mutationFn: submitComplaint,
//   onSuccess: () => {
//     toast.success('Complaint submitted successfully');
//     queryClient.invalidateQueries({ queryKey: ['complaints'] });
//   },
//   onError: (error) => {
//     toast.error('Error', { description: error.message });
//   },
// });
