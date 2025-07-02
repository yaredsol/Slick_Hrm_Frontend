import { authApi } from "../actionCreators/Api";
import { Dispatch } from "redux";
import { AUTH_ACTION_TYPES } from "../actiontypes";
import { AUTH_ACTION, AUTH_STATE, USER, LoginCredentials } from "../actions/actionAuth";

type SuccessCallback = (userData?: USER, token?: string) => void;
type ErrorCallback = (message: string) => void;

export const login =
  (
    credentials: LoginCredentials,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) =>
  (dispatch: Dispatch<AUTH_ACTION>) => {
    authApi()
      .login({ email: credentials.email, password: credentials.password })
      .then((response: any) => {
        // Handle backend response with {success: true, message: null}
        if (response.data.success) {
          const userData = response.data.user || null; // Adjust based on actual backend response
          const token = response.data.token || null; // Adjust based on actual backend response
          
          dispatch({
            type: AUTH_ACTION_TYPES.LOGIN_SUCCESS,
            payload: userData as USER,
          });
          onSuccess(userData, token);
        } else {
          throw new Error(response.data.message || "Login failed");
        }
      })
      .catch((err: any) => {
        dispatch({
          type: AUTH_ACTION_TYPES.LOGIN_FAILURE,
          payload: err?.response?.data?.message || err.message || "Login failed",
        });
        onError(err?.response?.data?.message || err.message || "Login failed");
      });
  };

export const logout = () => (dispatch: Dispatch<AUTH_ACTION>) => {
  authApi()
    .logout()
    .then(() => {
      dispatch({ type: AUTH_ACTION_TYPES.LOGOUT });
    })
    .catch(() => {
      dispatch({ type: AUTH_ACTION_TYPES.LOGOUT });
    });
};

export const register =
  (
    account: AUTH_STATE,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) =>
  (dispatch: Dispatch<AUTH_ACTION>) => {
    dispatch({ type: AUTH_ACTION_TYPES.REGISTER_REQUEST, payload: account });

    authApi()
      .register(account)
      .then((response) => {
        dispatch({
          type: AUTH_ACTION_TYPES.REGISTER_SUCCESS,
          payload: response.data as USER,
        });
        onSuccess();
      })
      .catch((error) => {
        dispatch({
          type: AUTH_ACTION_TYPES.REGISTER_FAILURE,
          payload: error?.response?.data?.message || error.message,
        });
        onError(error?.response?.data?.message || error.message);
      });
  };

export const verifyEmail =
  (
    token: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) =>
  (dispatch: Dispatch<AUTH_ACTION>) => {
    dispatch({ type: AUTH_ACTION_TYPES.VERIFY_EMAIL_REQUEST, payload: token });

    authApi()
      .verifyEmail(token)
      .then(() => {
        dispatch({ type: AUTH_ACTION_TYPES.VERIFY_EMAIL_SUCCESS, payload: token });
        onSuccess();
      })
      .catch((error: any) => {
        dispatch({
          type: AUTH_ACTION_TYPES.VERIFY_EMAIL_FAILURE,
          payload: error?.response?.data?.message || error.message,
        });
        onError(error?.response?.data?.message || error.message);
      });
  };

export const forgotPassword =
  (
    email: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) =>
  (dispatch: Dispatch<AUTH_ACTION>) => {
    dispatch({ type: AUTH_ACTION_TYPES.FORGOT_PASSWORD_REQUEST, payload: email });

    authApi()
      .forgotPassword(email)
      .then(() => {
        dispatch({ type: AUTH_ACTION_TYPES.FORGOT_PASSWORD_SUCCESS, payload: email });
        onSuccess();
      })
      .catch((error: any) => {
        dispatch({
          type: AUTH_ACTION_TYPES.FORGOT_PASSWORD_FAILURE,
          payload: error?.response?.data?.message || error.message,
        });
        onError(error?.response?.data?.message || error.message);
      });
  };

export const resetPassword =
  (
    token: string,
    password: string,
    confirmPassword: string,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) =>
  (dispatch: Dispatch<AUTH_ACTION>) => {
    const payload = { token, password, confirmPassword };
    dispatch({ type: AUTH_ACTION_TYPES.RESET_PASSWORD_REQUEST, payload });

    authApi()
      .resetPassword(token, password, confirmPassword)
      .then(() => {
        dispatch({ type: AUTH_ACTION_TYPES.RESET_PASSWORD_SUCCESS });
        onSuccess();
      })
      .catch((error: any) => {
        dispatch({
          type: AUTH_ACTION_TYPES.RESET_PASSWORD_FAILURE,
          payload: error?.response?.data?.message || error.message,
        });
        onError(error?.response?.data?.message || error.message);
      });
  };

export const authActions = {
  login,
  logout,
  register,
  verifyEmail,
  forgotPassword,
  resetPassword,
};