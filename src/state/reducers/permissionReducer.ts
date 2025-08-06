import { PERMISSION_ACTION_TYPES } from "../actiontypes";
import {
  PERMISSION_STATE,
  ACTION_PERMISSION,
  PERMISSION,
} from "../actions/actionPermisson";

const initialState: PERMISSION_STATE = {
  entities: {},
  activeIds: [],
  loading: false,
  error: null,
  lastUpdated: undefined,
  totalCount: 0,
};

const normalizePermission = (data: any): PERMISSION => ({
  id: data.id,
  permissionTitle: data.permissionTitle,    
});

export const permissionReducer = (
  state: PERMISSION_STATE = initialState,
  action: ACTION_PERMISSION
): PERMISSION_STATE => {
  switch (action.type) {
    // FETCH all permissions
    case PERMISSION_ACTION_TYPES.FETCH_ALL_PERMISSION: {
      if (!action.payload || !Array.isArray(action.payload)) {
        return {
          ...state,
          loading: false,
          error: "Invalid payload for FETCH_ALL_PERMISSION",
        };
      }

      const allPermissions = action.payload.map(normalizePermission);

      const entities = allPermissions.reduce<Record<string, PERMISSION>>(
        (acc, permission) => {
          acc[permission.id] = permission;
          return acc;
        },
        {}
      );

      return {
        ...state,
        entities,
        activeIds: allPermissions.map((p) => p.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: allPermissions.length,
      };
    }

    // FETCH single permission by ID
    case PERMISSION_ACTION_TYPES.FETCH_BY_ID_PERMISSION: {
      if (!action.payload || typeof action.payload !== "object") {
        return {
          ...state,
          loading: false,
          error: "Invalid payload for FETCH_BY_ID_PERMISSION",
        };
      }

      const singlePermission = normalizePermission(action.payload as PERMISSION);

      return {
        ...state,
        entities: {
          ...state.entities,
          [singlePermission.id]: singlePermission,
        },
        activeIds: state.activeIds.includes(singlePermission.id)
          ? state.activeIds
          : [...state.activeIds, singlePermission.id],
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
    }

   
    // Set loading
    case PERMISSION_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: Boolean(action.payload),
      };

    // Set error
    case PERMISSION_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error:
          typeof action.payload === "string" || action.payload === null
            ? action.payload
            : null,
        loading: false,
      };

    default:
      return state;
  }
};
