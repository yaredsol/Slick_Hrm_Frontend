import axios from "axios";
import { appUrl } from "../AppURI";

const axiosInstance = axios.create({
  baseURL: appUrl,
  withCredentials: true,
});

interface Permission {
  id: string;
  permissionTitle: string;
  roleName: string;
  role: string;
  permission: string;
  roleId: string;
  permissionId: string;
}

interface User {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  isVerified: boolean;
  isActive: boolean;
  profilePictureUrl: string | null;
  permissions: Permission[];
}

interface LoginResponse {
  success: boolean;
  user: User;
  message?: string;
}

interface ForgotPasswordResponse {
  success: boolean;
  message?: string;
}

// Helper functions for localStorage
const storeUserData = (user: User) => {
  localStorage.setItem("user", JSON.stringify(user));

  // Extract unique roles and permissions
  if (user.permissions && user.permissions.length > 0) {
    // Get unique roles
    const roles = [...new Set(user.permissions.map((p) => p.roleName))];
    localStorage.setItem("userRoles", JSON.stringify(roles));

    // Get unique permissions
    const permissions = [
      ...new Set(user.permissions.map((p) => p.permissionTitle)),
    ];
    localStorage.setItem("userPermissions", JSON.stringify(permissions));

    // Store primary role (first role found)
    if (roles.length > 0) {
      localStorage.setItem("userRole", roles[0]);
    }
  }
};

const clearUserData = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("userRole");
  localStorage.removeItem("userRoles");
  localStorage.removeItem("userPermissions");
};

export const userService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    console.log("userService.login: Attempting login with email:", email);
    try {
      const response = await axiosInstance.post<LoginResponse>(
        "/Authentication/login",
        { email, password }
      );
      if (response.data.success && response.data.user) {
        storeUserData(response.data.user);
      }
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Login failed");
    }
  },

  forgotPassword: async (email: string): Promise<ForgotPasswordResponse> => {
    try {
      const response = await axiosInstance.post<ForgotPasswordResponse>(
        "/Authentication/forgotPassword",
        email, // Send as raw string instead of { email }
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to send reset link"
      );
    }
  },

  validateToken: async (): Promise<User | null> => {
    console.log("userService.validateToken: Attempting to validate token");
    try {
      const response = await axiosInstance.get<LoginResponse>(
        "/Authentication/validate-token"
      );
      if (response.data.success && response.data.user) {
        storeUserData(response.data.user);
        return response.data.user;
      }
      return null;
    } catch (error: any) {
      return null;
    }
  },

  logout: async (): Promise<void> => {
    try {
      await axiosInstance.post("/Authentication/logout");
      clearUserData();
    } catch (error: any) {
      throw error;
    }
  },

  // Helper methods to get stored user data
  getCurrentUser: (): User | null => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  getUserRole: (): string | null => {
    return localStorage.getItem("userRole");
  },

  getUserRoles: (): string[] => {
    const roles = localStorage.getItem("userRoles");
    return roles ? JSON.parse(roles) : [];
  },

  getUserPermissions: (): string[] => {
    const permissions = localStorage.getItem("userPermissions");
    return permissions ? JSON.parse(permissions) : [];
  },

  hasPermission: (permissionTitle: string): boolean => {
    const permissions = userService.getUserPermissions();
    return permissions.includes(permissionTitle);
  },

  hasRole: (roleName: string): boolean => {
    const roles = userService.getUserRoles();
    return roles.includes(roleName);
  },
};
