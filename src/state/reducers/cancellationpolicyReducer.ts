import { CANCELLATION_POLICY_ACTION_TYPES } from "../actiontypes";
import { CANCELLATION_POLICY_STATE, ACTION_CANCELLATION_POLICY, CANCELLATION_POLICY } from "../actions/actionCancellationPolicy";

const initialState: CANCELLATION_POLICY_STATE = {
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

const normalizeCancellationPolicy = (data: any): CANCELLATION_POLICY => ({
  id: data.id,
  cancilationPolicyDescription: data.cancilationPolicyDescription,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const cancellationPolicyReducer = (
  state: CANCELLATION_POLICY_STATE = initialState,
  action: ACTION_CANCELLATION_POLICY
): CANCELLATION_POLICY_STATE => {
  switch (action.type) {
    case CANCELLATION_POLICY_ACTION_TYPES.FETCH_ALL_CANCELLATION_POLICIES:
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

    case CANCELLATION_POLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATION_POLICY_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case CANCELLATION_POLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATION_POLICIES:
      const trash = action.payload.map(normalizeCancellationPolicy);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case CANCELLATION_POLICY_ACTION_TYPES.FETCH_CANCELLATION_POLICY:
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

    case CANCELLATION_POLICY_ACTION_TYPES.FETCH_BY_ID_CANCELLATION_POLICY:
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

    case CANCELLATION_POLICY_ACTION_TYPES.CREATE_CANCELLATION_POLICY:
      const newPolicy = normalizeCancellationPolicy(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newPolicy.id]: newPolicy,
        },
        activeIds: [...state.activeIds, newPolicy.id],
        totalCount: state.totalCount + 1,
        loading: false,
        error: null,
      };

    case CANCELLATION_POLICY_ACTION_TYPES.UPDATE_CANCELLATION_POLICY:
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

    case CANCELLATION_POLICY_ACTION_TYPES.DELETE_CANCELLATION_POLICY:
    case CANCELLATION_POLICY_ACTION_TYPES.SINGLE_HARD_DELETE_CANCELLATION_POLICY:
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

    case CANCELLATION_POLICY_ACTION_TYPES.MULTIHARD_DELETE_CANCELLATION_POLICIES:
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

    case CANCELLATION_POLICY_ACTION_TYPES.MULTISOFT_DELETE_CANCELLATION_POLICIES:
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

    case CANCELLATION_POLICY_ACTION_TYPES.MULTI_RECOVER_CANCELLATION_POLICIES:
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

    case CANCELLATION_POLICY_ACTION_TYPES.SINGLE_RECOVER_CANCELLATION_POLICY:
      const recoverId = action.payload;
      const recoverPolicy = state.trash[recoverId];
      return {
        ...state,
        entities: {
          ...state.entities,
          [recoverId]: recoverPolicy,
        },
        activeIds: [...state.activeIds, recoverId],
        trashIds: state.trashIds.filter((id) => id !== recoverId),
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([id]) => id !== recoverId)
        ),
        loading: false,
        error: null,
      };

    case CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};