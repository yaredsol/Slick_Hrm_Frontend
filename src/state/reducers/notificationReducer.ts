import { NOTIFICATION_ACTION_TYPES } from "../actiontypes";
import { NOTIFICATION_STATE, ACTION_NOTIFICATION } from "../actions/actionNotification";

const initialState: NOTIFICATION_STATE = {
  notifications: [],
  unreadCount: 0,
  loading: false,
  error: null,
};

export const notificationReducer = (
  state: NOTIFICATION_STATE = initialState,
  action: ACTION_NOTIFICATION
): NOTIFICATION_STATE => {
  switch (action.type) {
    case NOTIFICATION_ACTION_TYPES.FETCH_NOTIFICATIONS:
      return {
        ...state,
        notifications: (action as any).payload, // Use type assertion for payload
        error: null,
      };

    case NOTIFICATION_ACTION_TYPES.FETCH_UNREAD_COUNT:
      return {
        ...state,
        unreadCount: (action as any).payload, // Use type assertion for payload
      };

    case NOTIFICATION_ACTION_TYPES.MARK_AS_READ:
      const notificationId = (action as any).payload; // Use type assertion for payload
      return {
        ...state,
        notifications: state.notifications.map(notification =>
          notification.id === notificationId
            ? { ...notification, isRead: true }
            : notification
        ),
        unreadCount: Math.max(0, state.unreadCount - 1),
      };

    case NOTIFICATION_ACTION_TYPES.MARK_ALL_AS_READ:
      // No payload for MARK_ALL_AS_READ
      return {
        ...state,
        notifications: state.notifications.map(notification => ({
          ...notification,
          isRead: true,
        })),
        unreadCount: 0,
      };

    case NOTIFICATION_ACTION_TYPES.ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [(action as any).payload, ...state.notifications], // Use type assertion for payload
        unreadCount: state.unreadCount + 1,
      };

    case NOTIFICATION_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: (action as any).payload, // Use type assertion for payload
      };

    case NOTIFICATION_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: (action as any).payload, // Use type assertion for payload
        loading: false,
      };

    default:
      return state;
  }
};