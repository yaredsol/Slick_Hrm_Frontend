import { NOTIFICATION_ACTION_TYPES } from "../actiontypes";
import {
  NOTIFICATION_STATE,
  ACTION_NOTIFICATION,
  Notification,
} from "../actions/actionNotification";

const initialState: NOTIFICATION_STATE = {
  entities: {},
  activeIds: [],
  unreadIds: [],
  loading: false,
  error: null,
  lastUpdated: undefined,
  totalCount: 0,
  unreadCount: 0,
};

// ✅ Normalizer - Updated to match API response
const normalizeNotification = (data: any): Notification => ({
  id: data.id,
  title: data.title,
  message: data.message,
  notificationType: data.notificationType,
  isRead: data.isRead,
  toUserId: data.toUserId,
  appUser: data.appUser,
  createdAt: data.createdAt,
});

export const notificationReducer = (
  state: NOTIFICATION_STATE = initialState,
  action: ACTION_NOTIFICATION
): NOTIFICATION_STATE => {
  switch (action.type) {
    // ✅ FETCH_NOTIFICATIONS - Updated to match branch pattern
    case NOTIFICATION_ACTION_TYPES.FETCH_NOTIFICATIONS: {
      // Type guard for Notification[] payload
      const payload = action.payload as Notification[];
      const allNotifications = payload.map(normalizeNotification);
      
      const entities = allNotifications.reduce(
        (acc: Record<string, Notification>, item) => {
          acc[item.id] = item;
          return acc;
        },
        {}
      );

      const unreadIds = allNotifications
        .filter((n: Notification) => !n.isRead)
        .map((n: Notification) => n.id);

      return {
        ...state,
        entities: entities,
        activeIds: allNotifications.map((item: Notification) => item.id),
        unreadIds,
        unreadCount: unreadIds.length,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: allNotifications.length,
      };
    }

    // ✅ FETCH_UNREAD_COUNT
    case NOTIFICATION_ACTION_TYPES.FETCH_UNREAD_COUNT: {
      return {
        ...state,
        unreadCount: action.payload as number,
        loading: false,
        error: null,
      };
    }

    // ✅ MARK_AS_READ
    case NOTIFICATION_ACTION_TYPES.MARK_AS_READ: {
      const id = action.payload as string;
      const notification = state.entities[id];
      
      if (!notification) return state;

      return {
        ...state,
        entities: {
          ...state.entities,
          [id]: { ...notification, isRead: true },
        },
        unreadIds: state.unreadIds.filter((nId) => nId !== id),
        unreadCount: Math.max(0, state.unreadCount - 1),
      };
    }

    // ✅ MARK_ALL_AS_READ
    case NOTIFICATION_ACTION_TYPES.MARK_ALL_AS_READ: {
      const ids = action.payload as string[];
      const updatedEntities = Object.fromEntries(
        Object.entries(state.entities).map(([id, n]) => [
          id,
          { ...n, isRead: true },
        ])
      );

      return {
        ...state,
        entities: updatedEntities,
        unreadIds: [],
        unreadCount: 0,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    // ✅ SET_LOADING
    case NOTIFICATION_ACTION_TYPES.SET_LOADING: {
      return {
        ...state,
        loading: action.payload as boolean,
      };
    }

    // ✅ SET_ERROR
    case NOTIFICATION_ACTION_TYPES.SET_ERROR: {
      return {
        ...state,
        error: action.payload as string | null,
        loading: false,
      };
    }

    default:
      return state;
  }
};