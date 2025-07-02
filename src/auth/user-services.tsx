import axios from "axios";
import { appUrl } from "../AppURI";

const axiosInstance = axios.create({
  baseURL: appUrl,
  withCredentials: true,
});

interface User {
  id: string;
  username: string;
  email: string;
  fullName?: string;
  roles: string[];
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

export const userService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    console.log("userService.login: Attempting login with email:", email);
    try {
      const response = await axiosInstance.post<LoginResponse>(
        "/Authentication/login",
        { email, password }
      );
      console.log("userService.login: Response:", response.data);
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

      if (
        response.status === 200 &&
        response.data.success &&
        response.data.user
      ) {
        console.log(
          "userService.validateToken: Valid user:",
          response.data.user
        );
        return response.data.user;
      }
      return null;
    } catch (error: any) {
      return null;
    }
  },

  logout: async (): Promise<void> => {
    try {
      const response = await axiosInstance.post("/Authentication/logout");
      localStorage.clear();
      sessionStorage.clear();
    } catch (error: any) {
      throw error;
    }
  },
};
