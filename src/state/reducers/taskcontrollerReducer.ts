import { TASKCONTROLLER_ACTION_TYPES } from "../actiontypes";
import {
  ACTION_TASKCONTROLLER,
  TASKCONTROLLER_STATE,
  TASKCONTROLLER,
} from "../actions/actionTaskController";

const initialState: TASKCONTROLLER_STATE = {
  entities: {},
  activeIds: [],
  loading: false,
  error: null,
  lastUpdated: undefined,
  totalCount: 0,
};

const normalizeTaskController = (data: any): TASKCONTROLLER => ({
  id: data.id,
  taskcontrollerName: data.taskcontrollerName,
  taskcontrollerAddress: data.taskcontrollerAddress,
  taskcontrollercompanyName: data.taskcontrollercompanyName, 
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const taskcontrollerReducer = (
  state: TASKCONTROLLER_STATE = initialState,
  action: ACTION_TASKCONTROLLER
): TASKCONTROLLER_STATE => {
  switch (action.type) {
    case TASKCONTROLLER_ACTION_TYPES.FETCH_ALL_TASKCONTROLLER: {
      if (!action.payload || !Array.isArray(action.payload)) {
        return {
          ...state,
          loading: false,
          error: "Invalid payload for FETCH_ALL_TASKCONTROLLER",
        };
      }

      const all = action.payload.map(normalizeTaskController);
      const entities = all.reduce((acc: Record<string, TASKCONTROLLER>, item) => {
        acc[item.id] = item;
        return acc;
      }, {});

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

    case TASKCONTROLLER_ACTION_TYPES.FETCH_TASKCONTROLLER: {
      if (!action.payload || !Array.isArray(action.payload)) {
        return {
          ...state,
          loading: false,
          error: "Invalid payload for FETCH_TASKCONTROLLER",
        };
      }

      const fetched = action.payload.map(normalizeTaskController);
      const entities = fetched.reduce((acc: Record<string, TASKCONTROLLER>, item) => {
        acc[item.id] = item;
        return acc;
      }, {});

      return {
        ...state,
        entities: {
          ...state.entities,
          ...entities,
        },
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    case TASKCONTROLLER_ACTION_TYPES.FETCH_BY_ID_TASKCONTROLLER: {
      if (!action.payload || typeof action.payload !== "object") {
        return {
          ...state,
          loading: false,
          error: "Invalid payload for FETCH_BY_ID_TASKCONTROLLER",
        };
      }

      const single = normalizeTaskController(action.payload as TASKCONTROLLER);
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

    case TASKCONTROLLER_ACTION_TYPES.CREATE_TASKCONTROLLER: {
      if (!action.payload || typeof action.payload !== "object") {
        return {
          ...state,
          loading: false,
          error: "Invalid payload for CREATE_TASKCONTROLLER",
        };
      }

      const newItem = normalizeTaskController(action.payload as TASKCONTROLLER);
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
      };
    }

    case TASKCONTROLLER_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: Boolean(action.payload),
      };

    case TASKCONTROLLER_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: typeof action.payload === "string" || action.payload === null ? action.payload : null,
        loading: false,
      };

    default:
      return state;
  }
};
