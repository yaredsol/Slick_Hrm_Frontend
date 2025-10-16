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

// Match the User interface from your service
export interface User {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  isVerified: boolean;
  isActive: boolean;
  profilePictureUrl: string | null;
  permissions: Array<{
    id: string;
    permissionTitle: string;
    roleName: string;
    role: string;
    permission: string;
    roleId: string;
    permissionId: string;
  }>;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  setAuth: (user: User) => void;
  logout: () => Promise<void>;
  hasPermission: (permissionTitle: string) => boolean;
  hasRole: (roleName: string) => boolean;
  userRoles: string[];
  userPermissions: string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const IDLE_TIMEOUT = 15 * 60 * 1000; // 15 minutes
const WARNING_TIMEOUT = 30 * 1000; // 30 seconds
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

  // Helper functions for roles and permissions
  const userRoles = useMemo(() => {
    if (!user?.permissions) return [];
    return [...new Set(user.permissions.map((p) => p.roleName))];
  }, [user]);

  const userPermissions = useMemo(() => {
    if (!user?.permissions) return [];
    return [...new Set(user.permissions.map((p) => p.permissionTitle))];
  }, [user]);

  const hasPermission = useCallback(
    (permissionTitle: string): boolean => {
      return userPermissions.includes(permissionTitle);
    },
    [userPermissions]
  );

  const hasRole = useCallback(
    (roleName: string): boolean => {
      return userRoles.includes(roleName);
    },
    [userRoles]
  );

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
        // Only redirect if we're on an authorized route
        if (isAuthorizedRoute) {
          navigate("/login", { replace: true, state: { from: location } });
        }
      }
    } catch (error) {
      setIsAuthenticated(false);
      setUser(null);
      if (isAuthorizedRoute) {
        navigate("/login", { replace: true, state: { from: location } });
      }
    } finally {
      setIsLoading(false);
    }
  }, [location.pathname, isAuthorizedRoute, navigate, location]);

  // Initial auth check on mount
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // Handle route changes and auth state changes
  useEffect(() => {
    if (!isAuthenticated && isAuthorizedRoute && shouldValidateAuth) {
      message.info("Please login to access this page");
      navigate("/login", { replace: true, state: { from: location } });
    }
  }, [
    isAuthenticated,
    isAuthorizedRoute,
    shouldValidateAuth,
    navigate,
    location,
  ]);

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

  const setAuth = useCallback((userData: User) => {
    setIsAuthenticated(true);
    setUser(userData);
    setLogoutRedirect(false);
  }, []);

  const logout = useCallback(async () => {
    try {
      setLogoutRedirect(true);
      await userService.logout();
      setIsAuthenticated(false);
      setUser(null);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      // Clear local state even if server logout fails
      setIsAuthenticated(false);
      setUser(null);
      userService.getCurrentUser(); // This will clear localStorage
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const value = useMemo(
    () => ({
      isAuthenticated,
      user,
      isLoading,
      setAuth,
      logout,
      hasPermission,
      hasRole,
      userRoles,
      userPermissions,
    }),
    [
      isAuthenticated,
      user,
      isLoading,
      setAuth,
      logout,
      hasPermission,
      hasRole,
      userRoles,
      userPermissions,
    ]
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
