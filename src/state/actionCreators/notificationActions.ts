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

// ✅ Fetch all notifications
export const fetchNotifications =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_NOTIFICATION>) => {
    try {
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.SET_LOADING,
        payload: true,
      });

      const response = await notificationApi().getNotifications();
      const data = Array.isArray(response.data) ? response.data : [];

      dispatch({
        type: NOTIFICATION_ACTION_TYPES.FETCH_NOTIFICATIONS,
        payload: data,
      });

      onSuccess();
    } catch (err) {
      const message = getErrorMessage(err);
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.SET_ERROR,
        payload: message,
      });
      onError(message);
    } finally {
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.SET_LOADING,
        payload: false,
      });
    }
  };

// ✅ Fetch unread count
export const fetchUnreadCount =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_NOTIFICATION>) => {
    try {
      const response = await notificationApi().getUnreadCount();
      const unreadCount = response.data?.count ?? 0;

      dispatch({
        type: NOTIFICATION_ACTION_TYPES.FETCH_UNREAD_COUNT,
        payload: unreadCount,
      });

      onSuccess();
    } catch (err) {
      const message = getErrorMessage(err);
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.SET_ERROR,
        payload: message,
      });
      onError(message);
    }
  };

// ✅ Mark as read
export const markAsRead =
  (notificationId: string, onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_NOTIFICATION>) => {
    try {
      await notificationApi().markAsRead(notificationId);
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.MARK_AS_READ,
        payload: notificationId,
      });
      onSuccess();
    } catch (err) {
      const message = getErrorMessage(err);
      onError(message);
    }
  };

// ✅ Mark all as read
export const markAllAsRead =
  (ids: string[], onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_NOTIFICATION>) => {
    try {
      await notificationApi().markAllAsRead(ids);
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.MARK_ALL_AS_READ,
        payload: ids,
      });
      onSuccess();
    } catch (err) {
      const message = getErrorMessage(err);
      dispatch({
        type: NOTIFICATION_ACTION_TYPES.SET_ERROR,
        payload: message,
      });
      onError(message);
    }
  };

export const notificationActions = {
  fetchNotifications,
  fetchUnreadCount,
  markAsRead,
  markAllAsRead,
};