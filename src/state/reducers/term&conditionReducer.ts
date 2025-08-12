import { TERM_AND_CONDITION_ACTION_TYPES } from "../actiontypes";
import { 
  TERM_AND_CONDITION_STATE, 
  ACTION_TERM_AND_CONDITION, 
  TERM_AND_CONDITION 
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

const normalizeTermAndCondition = (data: any): TERM_AND_CONDITION => ({
  id: data.id,
  termandConditionDescription: data.termandConditionDescription || '',
  daysUntilHardDelete: data.daysUntilHardDelete || 45,
});

export const termAndConditionReducer = (
  state: TERM_AND_CONDITION_STATE = initialState,
  action: ACTION_TERM_AND_CONDITION
): TERM_AND_CONDITION_STATE => {
  switch (action.type) {
    case TERM_AND_CONDITION_ACTION_TYPES.FETCH_ALL_TERM_AND_CONDITION:
      const all = action.payload.map(normalizeTermAndCondition);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.FETCH_TRASH_TERM_AND_CONDITION_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.FETCH_TRASH_TERM_AND_CONDITIONS:
      const trash = action.payload.map(normalizeTermAndCondition);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case TERM_AND_CONDITION_ACTION_TYPES.FETCH_TERM_AND_CONDITION:
      const fetched = action.payload.map(normalizeTermAndCondition);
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

    case TERM_AND_CONDITION_ACTION_TYPES.FETCH_BY_ID_TERM_AND_CONDITION:
      const single = normalizeTermAndCondition(action.payload);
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
      const newTerm = normalizeTermAndCondition(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newTerm.id]: newTerm,
        },
        activeIds: [...state.activeIds, newTerm.id],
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
        activeIds: state.activeIds.filter((tid) => tid !== action.payload),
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
      const newTrash = softDeleted.reduce(
        (acc, id) => ({
          ...acc,
          [id]: state.entities[id],
        }),
        {}
      );
      return {
        ...state,
        trash: { ...state.trash, ...newTrash },
        trashIds: [...state.trashIds, ...softDeleted],
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([id]) => !softDeleted.includes(id))
        ),
        activeIds: state.activeIds.filter((id) => !softDeleted.includes(id)),
        loading: false,
        error: null,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.MULTI_RECOVER_TERM_AND_CONDITION:
      const recoveredIds = action.payload;
      const recovered = recoveredIds.reduce(
        (acc, id) => ({
          ...acc,
          [id]: state.trash[id],
        }),
        {}
      );
      return {
        ...state,
        entities: { ...state.entities, ...recovered },
        activeIds: [...state.activeIds, ...recoveredIds],
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([id]) => !recoveredIds.includes(id))
        ),
        trashIds: state.trashIds.filter((id) => !recoveredIds.includes(id)),
        loading: false,
        error: null,
      };

    case TERM_AND_CONDITION_ACTION_TYPES.SINGLE_RECOVER_TERM_AND_CONDITION:
      const recoverId = action.payload;
      const recoverTerm = state.trash[recoverId];
      return {
        ...state,
        entities: {
          ...state.entities,
          [recoverId]: recoverTerm,
        },
        activeIds: [...state.activeIds, recoverId],
        trashIds: state.trashIds.filter((id) => id !== recoverId),
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([id]) => id !== recoverId)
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