export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  jurisdiction: string;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

export interface StoredCredentials {
  email: string;
  password: string;
  user: Omit<User, 'createdAt'>;
}
