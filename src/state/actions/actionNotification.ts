import { NOTIFICATION_ACTION_TYPES } from "../actiontypes";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  isRead: boolean;
  createdAt: string;
  createdBy?: string;
  relatedEntity?: string;
  relatedEntityId?: string;
}

export interface NOTIFICATION_STATE {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
}

// Action interfaces
interface FetchNotificationsAction {
  type: typeof NOTIFICATION_ACTION_TYPES.FETCH_NOTIFICATIONS;
  payload: Notification[];
}

interface FetchUnreadCountAction {
  type: typeof NOTIFICATION_ACTION_TYPES.FETCH_UNREAD_COUNT;
  payload: number;
}

interface MarkAsReadAction {
  type: typeof NOTIFICATION_ACTION_TYPES.MARK_AS_READ;
  payload: string; // notification id
}

interface MarkAllAsReadAction {
  type: typeof NOTIFICATION_ACTION_TYPES.MARK_ALL_AS_READ;
}

interface AddNotificationAction {
  type: typeof NOTIFICATION_ACTION_TYPES.ADD_NOTIFICATION;
  payload: Notification;
}

interface SetLoadingAction {
  type: typeof NOTIFICATION_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof NOTIFICATION_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_NOTIFICATION =
  | FetchNotificationsAction
  | FetchUnreadCountAction
  | MarkAsReadAction
  | MarkAllAsReadAction
  | AddNotificationAction
  | SetLoadingAction
  | SetErrorAction;