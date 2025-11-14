import axios from "axios";
import { appUrl } from "../AppURI";

const axiosInstance = axios.create({
  baseURL: appUrl,
  withCredentials: true,
});

interface Permission {
  permissionTitle: string;
}

interface Role {
  name: string;
  permissions: Permission[];
}

interface User {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  permissions: Role[]; // Updated to match your API response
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

  if (user.permissions && user.permissions.length > 0) {
    const role = user.permissions[0];
    localStorage.setItem("userRole", role.name);

    const permissions = role.permissions.map((p) => p.permissionTitle);
    localStorage.setItem("userPermissions", JSON.stringify(permissions));
  }
};

const clearUserData = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("userRole");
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
        storeUserData(response.data.user); // Store user data in localStorage
      }
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Login failed");
    }
  },

  forgotPassword: async (email: string): Promise<ForgotPasswordResponse> => {
    try {
      const response = await axiosInstance.post<ForgotPasswordResponse>(
        "/Authentication/forgot-password",
        { email }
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
        storeUserData(response.data.user); // Store user data if token is valid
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
      clearUserData(); // Clear localStorage on logout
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

  getUserPermissions: (): string[] => {
    const permissions = localStorage.getItem("userPermissions");
    return permissions ? JSON.parse(permissions) : [];
  },

  hasPermission: (permissionTitle: string): boolean => {
    const permissions = userService.getUserPermissions();
    return permissions.includes(permissionTitle);
  },
};
