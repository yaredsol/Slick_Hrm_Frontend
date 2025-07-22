import { TASKACTION_ACTION_TYPES } from "../actiontypes";
import { TASKACTION_STATE, ACTION_TASK_ACTION, TASKACTION } from "../actions/actionTaskAction";

const initialState: TASKACTION_STATE = {
  entities: {},
  activeIds: [],
  loading: false,
  error: null,
  lastUpdated: undefined,
  totalCount: 0,
};

const normalizeTaskAction = (data: any): TASKACTION => ({
  id: data.id,
  taskactionName: data.taskactionName,
  taskactionAddress: data.taskactionAddress,
  taskactioncompanyName: data.taskactioncompanyName,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const taskactionReducer = (
  state: TASKACTION_STATE = initialState,
  action: ACTION_TASK_ACTION
): TASKACTION_STATE => {
  switch (action.type) {
    case TASKACTION_ACTION_TYPES.FETCH_ALL_TASKACTION: {
      if (!action.payload || !Array.isArray(action.payload)) {
        return {
          ...state,
          loading: false,
          error: "Payload is null or invalid for FETCH_ALL_TASKACTION",
        };
      }

      const all = action.payload.map(normalizeTaskAction);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };
    }

    case TASKACTION_ACTION_TYPES.FETCH_TASKACTION: {
      if (!action.payload || !Array.isArray(action.payload)) {
        return {
          ...state,
          loading: false,
          error: "Payload is null or invalid for FETCH_TASKACTION",
        };
      }

      const fetched = action.payload.map(normalizeTaskAction);
      return {
        ...state,
        entities: {
          ...state.entities,
          ...fetched.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        },
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    case TASKACTION_ACTION_TYPES.FETCH_BY_ID_TASKACTION: {
      if (!action.payload || typeof action.payload !== "object") {
        return {
          ...state,
          loading: false,
          error: "Payload is null or invalid for FETCH_BY_ID_TASKACTION",
        };
      }

      const single = normalizeTaskAction(action.payload as TASKACTION);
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

    case TASKACTION_ACTION_TYPES.CREATE_TASKACTION: {
      if (!action.payload || typeof action.payload !== "object") {
        return {
          ...state,
          loading: false,
          error: "Payload is null or invalid for CREATE_TASKACTION",
        };
      }

      const newItem = normalizeTaskAction(action.payload as TASKACTION);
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

    case TASKACTION_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: Boolean(action.payload),
      };

    case TASKACTION_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload as string,
        loading: false,
      };

    default:
      return state;
  }
};
