import { TERM_AND_CONDITION_ACTION_TYPES } from "../actiontypes";
import {
  TERM_AND_CONDITION,
  TERM_AND_CONDITION_STATE,
  ACTION_TERM_AND_CONDITION,
} from "../actions/actionTerm&Condition";

const initialState: TERM_AND_CONDITION_STATE = {
  entities: {},
  trash: {},
  activeIds: [],
  trashIds: [],
  loading: false,
  error: null,
  lastUpdated: undefined,
  totalCount: 0,
  trashCount: 0,
};

const normalize = (data: any): TERM_AND_CONDITION => ({
  id: data.id,
  description: data.description || '',
  daysUntilHardDelete: data.daysUntilHardDelete|| 45,
});

export const termAndConditionReducer = (
  state: TERM_AND_CONDITION_STATE = initialState,
  action: ACTION_TERM_AND_CONDITION
): TERM_AND_CONDITION_STATE => {
  switch (action.type) {
    case TERM_AND_CONDITION_ACTION_TYPES.FETCH_ALL_TERM_AND_CONDITION:
      const all = action.payload.map(normalize);
      return {
        ...state,
        entities: Object.fromEntries(all.map((item) => [item.id, item])),
        activeIds: all.map((item) => item.id),
        totalCount: all.length,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case TERM_AND_CONDITION_ACTION_TYPES.FETCH_TRASH_TERM_AND_CONDITION_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.FETCH_TRASH_TERM_AND_CONDITIONS:
      const trashItems = action.payload.map(normalize);
      return {
        ...state,
        trash: Object.fromEntries(trashItems.map((item) => [item.id, item])),
        trashIds: trashItems.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case TERM_AND_CONDITION_ACTION_TYPES.FETCH_TERM_AND_CONDITION:
      const fetched = action.payload.map(normalize);
      return {
        ...state,
        entities: {
          ...state.entities,
          ...Object.fromEntries(fetched.map((item) => [item.id, item])),
        },
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case TERM_AND_CONDITION_ACTION_TYPES.FETCH_BY_ID_TERM_AND_CONDITION:
      const single = normalize(action.payload);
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

   case TERM_AND_CONDITION_ACTION_TYPES.CREATE_TERM_AND_CONDITION:
  const newItem = {
    ...normalize(action.payload),
    description: action.payload.description || state.entities[action.payload.id]?.description || ''
  };
  return {
    ...state,
    entities: {
      ...state.entities,
      [newItem.id]: newItem,
    },
    activeIds: [...state.activeIds, newItem.id],
    totalCount: state.totalCount + 1,
    loading: false,
    error: null,
  };

    case TERM_AND_CONDITION_ACTION_TYPES.UPDATE_TERM_AND_CONDITION:
      const { id, updatedData } = action.payload;
      return {
        ...state,
        entities: {
          ...state.entities,
          [id]: {
            ...state.entities[id],
            ...updatedData,
          },
        },
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case TERM_AND_CONDITION_ACTION_TYPES.DELETE_TERM_AND_CONDITION:
    case TERM_AND_CONDITION_ACTION_TYPES.SINGLE_HARD_DELETE_TERM_AND_CONDITION:
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => key !== action.payload)
        ),
        activeIds: state.activeIds.filter((id) => id !== action.payload),
        totalCount: state.totalCount - 1,
        loading: false,
        error: null,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.MULTIHARD_DELETE_TERM_AND_CONDITION:
      const idsToDelete = action.payload;
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => !idsToDelete.includes(key))
        ),
        activeIds: state.activeIds.filter((id) => !idsToDelete.includes(id)),
        totalCount: state.totalCount - idsToDelete.length,
        loading: false,
        error: null,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.MULTISOFT_DELETE_TERM_AND_CONDITION:
      const softDeleted = action.payload;
      const movedToTrash = Object.fromEntries(
        softDeleted.map((id) => [id, state.entities[id]])
      );
      return {
        ...state,
        trash: { ...state.trash, ...movedToTrash },
        trashIds: [...state.trashIds, ...softDeleted],
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => !softDeleted.includes(key))
        ),
        activeIds: state.activeIds.filter((id) => !softDeleted.includes(id)),
        loading: false,
        error: null,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.MULTI_RECOVER_TERM_AND_CONDITION:
      const recovered = action.payload.reduce((acc, id) => {
        acc[id] = state.trash[id];
        return acc;
      }, {} as Record<string, TERM_AND_CONDITION>);
      return {
        ...state,
        entities: { ...state.entities, ...recovered },
        activeIds: [...state.activeIds, ...action.payload],
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([key]) => !action.payload.includes(key))
        ),
        trashIds: state.trashIds.filter((id) => !action.payload.includes(id)),
        loading: false,
        error: null,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.SINGLE_RECOVER_TERM_AND_CONDITION:
      const recoverId = action.payload;
      const recoverItem = state.trash[recoverId];
      return {
        ...state,
        entities: {
          ...state.entities,
          [recoverId]: recoverItem,
        },
        activeIds: [...state.activeIds, recoverId],
        trashIds: state.trashIds.filter((id) => id !== recoverId),
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([key]) => key !== recoverId)
        ),
        loading: false,
        error: null,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};
