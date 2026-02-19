export interface User {
  name: string;
  email: string;
  photoUrl?: string;
}

export interface UserDTO extends User {
  id: number;
  role: string;
  deleted: boolean;
  isEmailConfirmed: boolean;
  providerId: string | null;
  resetToken: string | null;
  resetTokenExpiry: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface SignupData {
  user: UserDTO;
  accessToken: string;
  refreshToken: string;
}

export type SignupResponse = SignupData;

export interface SignupRequest extends User {
  password: string;
}

export interface SigninRequest {
  email: string;
  password: string;
}

export type SigninResponse = SignupData;
