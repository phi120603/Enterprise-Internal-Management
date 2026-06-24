import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  storage,
  decodeJwt,
  isTokenExpired,
  type JwtPayload,
  clearAllForms,
} from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { queryClient, setupApiInterceptors } from "@/lib";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { authService } from "@/features/auth/services";

type AuthUser = {
  id: string;
  email: string;
  userName: string;
  name: string;
};

type AuthContextType = {
  isAuthenticated: boolean;
  isInitializing: boolean;
  isLoggingOut: boolean;
  user: AuthUser | null;
  login: (token: string) => void;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

type LoginNavigationState = {
  authMessage?: string;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const getToken = () => storage.get<string>(LOCAL_STORAGE_KEYS.ACCESS_TOKEN);

  const clearAuthSession = useCallback(() => {
    storage.remove(LOCAL_STORAGE_KEYS.ACCESS_TOKEN);
    clearAllForms();
    queryClient.clear();
    setUser(null);
  }, []);

  const redirectToLogin = useCallback(
    (state?: LoginNavigationState) => {
      setIsLoggingOut(true);
      clearAuthSession();

      if (window.location.pathname === ROUTES.login.path) {
        if (state?.authMessage) {
          navigate(ROUTES.login.path, { replace: true, state });
        }

        setIsLoggingOut(false);
        return;
      }

      navigate(ROUTES.login.path, { replace: true, state });
    },
    [clearAuthSession, navigate],
  );

  const login = (token: string) => {
    storage.set(LOCAL_STORAGE_KEYS.ACCESS_TOKEN, token);
    queryClient.clear();

    const mappedUser = mapTokenToUser(token);

    if (!mappedUser) {
      clearAuthSession();
      setIsLoggingOut(false);
      return;
    }

    setUser(mappedUser);
    setIsLoggingOut(false);
  };

  const logout = useCallback(async () => {
    const logoutRequest = authService.logout();
    redirectToLogin();

    try {
      await logoutRequest;
    } catch {
      // Always clear local auth session even if server-side logout fails.
    }
  }, [redirectToLogin]);

  const handleSessionExpired = useCallback(() => {
    redirectToLogin({ authMessage: MESSAGES.auth.sessionExpired });
  }, [redirectToLogin]);

  useEffect(() => {
    if (location.pathname === ROUTES.login.path) {
      setIsLoggingOut(false);
      return;
    }

    const token = getToken();
    if (token && isTokenExpired(token)) {
      handleSessionExpired();
    }
  }, [location.pathname, handleSessionExpired]);

  // Bootstrap auth on first load
  useEffect(() => {
    const token = getToken();

    if (!token) {
      clearAuthSession();
      setIsLoggingOut(false);
      setIsInitializing(false);
      return;
    }

    if (isTokenExpired(token)) {
      handleSessionExpired();
      setIsInitializing(false);
      return;
    }

    const mappedUser = mapTokenToUser(token);

    if (!mappedUser) {
      handleSessionExpired();
      setIsInitializing(false);
      return;
    }

    setUser(mappedUser);
    setIsLoggingOut(false);
    setIsInitializing(false);
  }, [clearAuthSession, handleSessionExpired]);

  // Setup API interceptors for authorization and global 401 handling
  useEffect(() => {
    setupApiInterceptors({
      getAccessToken: () => getToken() ?? null,
      onUnauthorized: handleSessionExpired,
    });
  }, [handleSessionExpired]);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!user,
        isInitializing,
        isLoggingOut,
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function mapTokenToUser(token: string): AuthUser | null {
  const payload = decodeJwt<JwtPayload>(token);
  if (!payload) return null;

  return {
    id: payload.userId,
    email: payload.email,
    userName: payload.userName,
    name: payload.fullName,
  };
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
