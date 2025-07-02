import { AUTH_ACTION_TYPES } from "../actiontypes";

// User data structure
export interface USER {
  id: number;
  username: string;
  email: string;
  fullName?: string;
  token?: string; // Optional: token after login
  roles?: string[]; // Optional: user roles
}

// Auth state shape in Redux store
export interface AUTH_STATE {
  loading?: boolean;
  isAuthenticated: boolean;
  user?: USER | null;
  error?: string | null;
}

// Interface for login credentials (email + password)
export interface LoginCredentials {
  email: string;
  password: string;
}

// Action Interfaces

interface LOGIN_SUCCESS_ACTION {
  type: AUTH_ACTION_TYPES.LOGIN_SUCCESS;
  payload: USER;
}

interface LOGIN_FAILURE_ACTION {
  type: AUTH_ACTION_TYPES.LOGIN_FAILURE;
  payload: string; // error message
}

interface LOGOUT_ACTION {
  type: AUTH_ACTION_TYPES.LOGOUT;
}

interface REGISTER_REQUEST_ACTION {
  type: AUTH_ACTION_TYPES.REGISTER_REQUEST;
  payload: AUTH_STATE;
}

interface REGISTER_SUCCESS_ACTION {
  type: AUTH_ACTION_TYPES.REGISTER_SUCCESS;
  payload: USER;
}

interface REGISTER_FAILURE_ACTION {
  type: AUTH_ACTION_TYPES.REGISTER_FAILURE;
  payload: string; // error message
}

interface VERIFY_EMAIL_REQUEST_ACTION {
  type: AUTH_ACTION_TYPES.VERIFY_EMAIL_REQUEST;
  payload: string; // token
}

interface VERIFY_EMAIL_SUCCESS_ACTION {
  type: AUTH_ACTION_TYPES.VERIFY_EMAIL_SUCCESS;
  payload: string; // token or success message
}

interface VERIFY_EMAIL_FAILURE_ACTION {
  type: AUTH_ACTION_TYPES.VERIFY_EMAIL_FAILURE;
  payload: string; // error message
}

interface FORGOT_PASSWORD_REQUEST_ACTION {
  type: AUTH_ACTION_TYPES.FORGOT_PASSWORD_REQUEST;
  payload: string; // email
}

interface FORGOT_PASSWORD_SUCCESS_ACTION {
  type: AUTH_ACTION_TYPES.FORGOT_PASSWORD_SUCCESS;
  payload: string; // email
}

interface FORGOT_PASSWORD_FAILURE_ACTION {
  type: AUTH_ACTION_TYPES.FORGOT_PASSWORD_FAILURE;
  payload: string; // error message
}

interface RESET_PASSWORD_REQUEST_ACTION {
  type: AUTH_ACTION_TYPES.RESET_PASSWORD_REQUEST;
  payload: { token: string; password: string; confirmPassword: string };
}

interface RESET_PASSWORD_SUCCESS_ACTION {
  type: AUTH_ACTION_TYPES.RESET_PASSWORD_SUCCESS;
}

interface RESET_PASSWORD_FAILURE_ACTION {
  type: AUTH_ACTION_TYPES.RESET_PASSWORD_FAILURE;
  payload: string; // error message
}

// Union type for all auth actions
export type AUTH_ACTION =
  | LOGIN_SUCCESS_ACTION
  | LOGIN_FAILURE_ACTION
  | LOGOUT_ACTION
  | REGISTER_REQUEST_ACTION
  | REGISTER_SUCCESS_ACTION
  | REGISTER_FAILURE_ACTION
  | VERIFY_EMAIL_REQUEST_ACTION
  | VERIFY_EMAIL_SUCCESS_ACTION
  | VERIFY_EMAIL_FAILURE_ACTION
  | FORGOT_PASSWORD_REQUEST_ACTION
  | FORGOT_PASSWORD_SUCCESS_ACTION
  | FORGOT_PASSWORD_FAILURE_ACTION
  | RESET_PASSWORD_REQUEST_ACTION
  | RESET_PASSWORD_SUCCESS_ACTION
  | RESET_PASSWORD_FAILURE_ACTION;
