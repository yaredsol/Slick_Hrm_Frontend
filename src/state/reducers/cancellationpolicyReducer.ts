import { CANCELLATIONPOLICY_ACTION_TYPES } from "../actiontypes";
import { CANCELLATIONPOLICY_STATE, ACTION_CANCELLATIONPOLICY, CANCELLATIONPOLICY } from "../actions/actionCancellationPolicy";

const initialState: CANCELLATIONPOLICY_STATE = {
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

const normalizeCancellationPolicy = (data: any): CANCELLATIONPOLICY => ({
  id: data.id,
  policyName: data.policyName,
  policyDescription: data.policyDescription,
  daysUntilHardDelete: data.daysUntilHardDelete || 0,
  penaltyPercentage: 0, // Default value
  daysBeforeCancellationAllowed: 0, // Default value
});
export const cancellationPolicyReducer = (
  state: CANCELLATIONPOLICY_STATE = initialState,
  action: ACTION_CANCELLATIONPOLICY
): CANCELLATIONPOLICY_STATE => {
  switch (action.type) {
    case CANCELLATIONPOLICY_ACTION_TYPES.FETCH_ALL_CANCELLATIONPOLICY:
      const all = action.payload.map(normalizeCancellationPolicy);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case CANCELLATIONPOLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATIONPOLICY_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case CANCELLATIONPOLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATIONPOLICY:
      const trash = action.payload.map(normalizeCancellationPolicy);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case CANCELLATIONPOLICY_ACTION_TYPES.FETCH_CANCELLATIONPOLICY:
      const fetched = action.payload.map(normalizeCancellationPolicy);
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

    case CANCELLATIONPOLICY_ACTION_TYPES.FETCH_BY_ID_CANCELLATIONPOLICY:
      const single = normalizeCancellationPolicy(action.payload);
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

    case CANCELLATIONPOLICY_ACTION_TYPES.CREATE_CANCELLATIONPOLICY:
      const newItem = normalizeCancellationPolicy(action.payload);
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

    case CANCELLATIONPOLICY_ACTION_TYPES.UPDATE_CANCELLATIONPOLICY:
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

    case CANCELLATIONPOLICY_ACTION_TYPES.DELETE_CANCELLATIONPOLICY:
    case CANCELLATIONPOLICY_ACTION_TYPES.SINGLE_HARD_DELETE_CANCELLATIONPOLICY:
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => key !== action.payload)
        ),
        activeIds: state.activeIds.filter((cid) => cid !== action.payload),
        totalCount: state.totalCount - 1,
        loading: false,
        error: null,
      };

    case CANCELLATIONPOLICY_ACTION_TYPES.MULTIHARD_DELETE_CANCELLATIONPOLICY:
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

    case CANCELLATIONPOLICY_ACTION_TYPES.MULTISOFT_DELETE_CANCELLATIONPOLICY:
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

    case CANCELLATIONPOLICY_ACTION_TYPES.MULTI_RECOVER_CANCELLATIONPOLICY:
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

    case CANCELLATIONPOLICY_ACTION_TYPES.SINGLE_RECOVER_CANCELLATIONPOLICY:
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
          Object.entries(state.trash).filter(([id]) => id !== recoverId)
        ),
        loading: false,
        error: null,
      };

    case CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};
