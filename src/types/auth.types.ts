export interface User {
  id: number;
  email: string;
  created_at: string;
}

export interface AuthResponse {
  success?: boolean;
  error?: string;
}

export interface MeResponse {
  user?: User;
  error?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
}
