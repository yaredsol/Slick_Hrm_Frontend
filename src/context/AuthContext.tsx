import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { userService } from "../auth/user-services";
import { message } from "antd";
import GlobalLoading from "../uicontrols/Loading/LoadingOverlay";
export interface User {
  id: string;
  username: string;
  email: string;
  fullName?: string;
  roles: string[];
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  setAuth: (user: User) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const IDLE_TIMEOUT = 1 * 60 * 1000; // 15 minutes
const WARNING_TIMEOUT = 3 * 1000; // 30 seconds
const SKIP_VALIDATION_ROUTES = ["/", "/login", "/forgot-password", "/register"];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [logoutRedirect, setLogoutRedirect] = useState<boolean>(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthorizedRoute = useMemo(() => {
    const authorizedRoutes = ["/dashboard", "/profile"];
    return authorizedRoutes.some((route) =>
      location.pathname.startsWith(route)
    );
  }, [location.pathname]);

  const shouldValidateAuth = useMemo(() => {
    return (
      !SKIP_VALIDATION_ROUTES.includes(location.pathname) &&
      !logoutRedirect &&
      !isLoading
    );
  }, [location.pathname, logoutRedirect, isLoading]);

  const initializeAuth = useCallback(async (): Promise<void> => {
    if (SKIP_VALIDATION_ROUTES.includes(location.pathname)) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const validatedUser = await userService.validateToken();

      if (validatedUser) {
        setIsAuthenticated(true);
        setUser(validatedUser);
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (error) {
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, [location.pathname]);

  // Initial auth check on mount
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // Handle route changes and auth state changes
  useEffect(() => {
    if (!isAuthenticated && isAuthorizedRoute && shouldValidateAuth) {
      message.info("Please login to access this page");
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, isAuthorizedRoute, shouldValidateAuth, navigate]);

  // Idle timeout handler
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let warningId: NodeJS.Timeout;

    const resetTimeout = () => {
      clearTimeout(timeoutId);
      clearTimeout(warningId);

      warningId = setTimeout(() => {
        message.warning(
          "You will be logged out in 30 seconds due to inactivity."
        );
      }, IDLE_TIMEOUT - WARNING_TIMEOUT);

      timeoutId = setTimeout(() => {
        if (isAuthenticated && isAuthorizedRoute) {
          logout();
          message.info("Logged out due to inactivity");
        }
      }, IDLE_TIMEOUT);
    };

    const handleActivity = () => {
      if (isAuthenticated && isAuthorizedRoute) {
        resetTimeout();
      }
    };

    if (isAuthenticated && isAuthorizedRoute) {
      resetTimeout();
      const events = [
        "mousemove",
        "keydown",
        "mousedown",
        "scroll",
        "touchstart",
        "touchmove",
        "wheel",
      ];
      events.forEach((event) => window.addEventListener(event, handleActivity));

      return () => {
        clearTimeout(timeoutId);
        clearTimeout(warningId);
        events.forEach((event) =>
          window.removeEventListener(event, handleActivity)
        );
      };
    }
  }, [isAuthenticated, isAuthorizedRoute]);

  const setAuth = useCallback((user: User) => {
    setIsAuthenticated(true);
    setUser(user);
    setLogoutRedirect(false);
  }, []);

  const logout = useCallback(async () => {
    try {
      setLogoutRedirect(true);
      await userService.logout();
      setIsAuthenticated(false);
      setUser(null);
      navigate("/login");
    } catch (error) {
      setIsAuthenticated(false);
      setUser(null);
    }
  }, [navigate]);

  const value = useMemo(
    () => ({ isAuthenticated, user, isLoading, setAuth, logout }),
    [isAuthenticated, user, isLoading, setAuth, logout]
  );

  return (
    <>
      <GlobalLoading />
      <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    </>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
