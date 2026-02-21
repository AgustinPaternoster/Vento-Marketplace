import type { AuthUser } from "./userTypes";

export interface AuthSuccessResponse {
  status: "success";
  data: AuthUser;
}

export interface AuthErrorResponse {
  status: "error";
  message: string;
  code: number;
}

export interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
}
