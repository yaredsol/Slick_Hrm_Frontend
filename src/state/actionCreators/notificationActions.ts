import { Dispatch } from "redux";
import { NOTIFICATION_ACTION_TYPES } from "../actiontypes";
import { ACTION_NOTIFICATION } from "../actions/actionNotification";
import { notificationApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message ||
  err?.response?.data ||
  err.message ||
  "An unknown error occurred";

// Fetch all notifications
export const fetchNotifications =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_NOTIFICATION>) => {
    try {
      dispatch({ type: NOTIFICATION_ACTION_TYPES.SET_LOADING, payload: true });

      const response = await notificationApi().getNotifications();
      
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.FETCH_NOTIFICATIONS,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: NOTIFICATION_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

// Fetch unread count
export const fetchUnreadCount =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_NOTIFICATION>) => {
    try {
      const response = await notificationApi().getUnreadCount();
      
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.FETCH_UNREAD_COUNT,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    }
  };

// Mark notification as read
export const markAsRead =
  (notificationId: string, onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_NOTIFICATION>) => {
    try {
      await notificationApi().markAsRead(notificationId);
      
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.MARK_AS_READ,
        payload: notificationId,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      onError?.(errorMessage);
    }
  };

// Mark all notifications as read
export const markAllAsRead =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_NOTIFICATION>) => {
    try {
      await notificationApi().markAllAsRead();
      
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.MARK_ALL_AS_READ,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      onError?.(errorMessage);
    }
  };

export const notificationActions = {
  fetchNotifications,
  fetchUnreadCount,
  markAsRead,
  markAllAsRead,
};