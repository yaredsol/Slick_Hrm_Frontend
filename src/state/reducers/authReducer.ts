import { AUTH_ACTION, AUTH_STATE, USER } from "../actions/actionAuth";
import { AUTH_ACTION_TYPES } from "../actiontypes";

const initialState: AUTH_STATE = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
};

export const AUTH_REDUCER = (
  state = initialState,
  action: AUTH_ACTION
): AUTH_STATE => {
  switch (action.type) {
    case AUTH_ACTION_TYPES.LOGIN_SUCCESS:
    case AUTH_ACTION_TYPES.REGISTER_SUCCESS:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        error: null,
        loading: false,
      };

    case AUTH_ACTION_TYPES.LOGIN_FAILURE:
    case AUTH_ACTION_TYPES.REGISTER_FAILURE:
    case AUTH_ACTION_TYPES.VERIFY_EMAIL_FAILURE:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case AUTH_ACTION_TYPES.LOGOUT:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        error: null,
        loading: false,
      };

    case AUTH_ACTION_TYPES.VERIFY_EMAIL_SUCCESS:
      // You can adjust this depending on what you want to store on verify success
      return {
        ...state,
        error: null,
        loading: false,
      };

    default:
      return state;
  }
};
