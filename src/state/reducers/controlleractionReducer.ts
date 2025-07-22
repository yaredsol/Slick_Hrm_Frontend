import { CONTROLLERACTION_ACTION_TYPES } from "../actiontypes";
import {CONTROLLERACTION_STATE,ACTION_CONTROLLERACTION,CONTROLLERACTION,} from "../actions/actionControllerAction";

const initialState: CONTROLLERACTION_STATE = {
  entities: {},
  activeIds: [],
  loading: false,
  error: null,
  lastUpdated: undefined,
  totalCount: 0,
};

const normalizeControllerAction = (data: any): CONTROLLERACTION => ({
  id: data.id,
  contolleractionName: data.contolleractionName,          
  contolleractionAddress: data.contolleractionAddress,     
  contolleractioncompanyName: data.contolleractioncompanyName, 
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const controllerReducer = (
  state: CONTROLLERACTION_STATE = initialState,
  action: ACTION_CONTROLLERACTION
): CONTROLLERACTION_STATE => {
  switch (action.type) {
    case CONTROLLERACTION_ACTION_TYPES.FETCH_ALL_CONTROLLERACTION: {
      if (!action.payload || !Array.isArray(action.payload)) {
        return {
          ...state,
          loading: false,
          error: "Invalid payload for FETCH_ALL_CONTROLLERACTION",
        };
      }

      const all = action.payload.map(normalizeControllerAction);
      const entities = all.reduce<Record<string, CONTROLLERACTION>>(
        (acc, item) => {
          acc[item.id] = item;
          return acc;
        },
        {}
      );

      return {
        ...state,
        entities,
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };
    }

    case CONTROLLERACTION_ACTION_TYPES.FETCH_BY_ID_CONTROLLERACTION: {
      if (!action.payload || typeof action.payload !== "object") {
        return {
          ...state,
          loading: false,
          error: "Invalid payload for FETCH_BY_ID_CONTROLLERACTION",
        };
      }

      const single = normalizeControllerAction(action.payload as CONTROLLERACTION);
      return {
        ...state,
        entities: {
          ...state.entities,
          [single.id]: single,
        },
        activeIds: state.activeIds.includes(single.id)
          ? state.activeIds
          : [...state.activeIds, single.id],
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    case CONTROLLERACTION_ACTION_TYPES.CREATE_CONTROLLERACTION: {
      if (!action.payload || typeof action.payload !== "object") {
        return {
          ...state,
          loading: false,
          error: "Invalid payload for CREATE_CONTROLLERACTION",
        };
      }

      const newItem = normalizeControllerAction(action.payload as CONTROLLERACTION);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newItem.id]: newItem,
        },
        activeIds: state.activeIds.includes(newItem.id)
          ? state.activeIds
          : [...state.activeIds, newItem.id],
        totalCount: state.totalCount + 1,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    case CONTROLLERACTION_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: Boolean(action.payload),
      };

    case CONTROLLERACTION_ACTION_TYPES.SET_ERROR:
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
