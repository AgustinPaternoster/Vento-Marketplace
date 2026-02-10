import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import httpClient from "../utils/httpClient";
import type { AuthUser } from "../types/userTypes";
import type { AuthSuccessResponse, AuthErrorResponse, AuthContextValue } from "../types/authTypes";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  //Tambien disponible junto con los datos del usuario, y el booleano isLoading, necesario para despues de actualizar en backend.
  const refreshSession = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await httpClient.get<AuthSuccessResponse | AuthErrorResponse>("/auth/me");
      if (response.data.status === "success") {
        setUser(response.data.data);
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      refreshSession,
    }),
    [user, isLoading, refreshSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
