export interface User {
  userId: number;
  userName: string;
  userEmail: string;
  role: 'BUYER' | 'SELLER' | 'ADMIN' | string;
  contactNumber: string;
}

export interface LoginRequest {
  userEmail: string;
  password: string;
}

export interface RegisterRequest {
  userName: string;
  userEmail: string;
  password: string;
  role: string;
  userContactNumber: string;
} 