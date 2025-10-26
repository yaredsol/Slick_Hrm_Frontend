import { NOTIFICATION_ACTION_TYPES } from "../actiontypes";

export interface Notification {
  id: string;
  title: string;
  message: string;
  notificationType: "info" | "warning" | "error" | "success";
  isRead: boolean;
  toUserId: string;
  appUser: any;
  createdAt?: string;
}

export interface NOTIFICATION_STATE {
  entities: Record<string, Notification>;
  activeIds: string[];
  unreadIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
  unreadCount: number;
}

// ✅ Strongly typed actions
export interface FetchNotificationsAction {
  type: typeof NOTIFICATION_ACTION_TYPES.FETCH_NOTIFICATIONS;
  payload: Notification[];
}

export interface FetchUnreadCountAction {
  type: typeof NOTIFICATION_ACTION_TYPES.FETCH_UNREAD_COUNT;
  payload: number;
}

export interface MarkAsReadAction {
  type: typeof NOTIFICATION_ACTION_TYPES.MARK_AS_READ;
  payload: string;
}

export interface MarkAllAsReadAction {
  type: typeof NOTIFICATION_ACTION_TYPES.MARK_ALL_AS_READ;
  payload: string[];
}

export interface SetLoadingAction {
  type: typeof NOTIFICATION_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

export interface SetErrorAction {
  type: typeof NOTIFICATION_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

// ✅ Union of all possible notification actions
export type ACTION_NOTIFICATION =
  | FetchNotificationsAction
  | FetchUnreadCountAction
  | MarkAsReadAction
  | MarkAllAsReadAction
  | SetLoadingAction
  | SetErrorAction;