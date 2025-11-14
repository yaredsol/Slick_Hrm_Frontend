import { BUSINESSGROUP_ACTION_TYPES } from "../actiontypes";
import { BUSINESSGROUP_STATE, ACTION_BUSINESSGROUP, BUSINESSGROUP } from "../actions/actionBusinessGroup";

const initialState: BUSINESSGROUP_STATE = {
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

const normalizeBusinessGroup = (data: any): BUSINESSGROUP => ({
  id: data.id,
  businessGroupName: data.businessGroupName,
  businessGroupDescription: data.businessGroupDescription,
  companies: data.companies,
  daysUntilHardDelete: data.daysUntilHardDelete, 
});

export const businessGroupReducer = (
  state: BUSINESSGROUP_STATE = initialState,
  action: ACTION_BUSINESSGROUP
): BUSINESSGROUP_STATE => {
  switch (action.type) {
    case BUSINESSGROUP_ACTION_TYPES.FETCH_ALL_BUSINESSGROUP:
      const all = action.payload.map(normalizeBusinessGroup);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };
    case BUSINESSGROUP_ACTION_TYPES.FETCH_TRASH_BUSINESSGROUP_COUNT:
      return {
        ...state,
        trashCount: action.payload, // Assuming payload is the count number
        loading: false,
        error: null,
      };
    case BUSINESSGROUP_ACTION_TYPES.FETCH_TRASH_BUSINESSGROUPS:
      const trash = action.payload.map(normalizeBusinessGroup);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case BUSINESSGROUP_ACTION_TYPES.FETCH_BUSINESSGROUP:
      const fetched = action.payload.map(normalizeBusinessGroup);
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

    case BUSINESSGROUP_ACTION_TYPES.FETCH_BY_ID_BUSINESSGROUP:
      const single = normalizeBusinessGroup(action.payload);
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

    case BUSINESSGROUP_ACTION_TYPES.CREATE_BUSINESSGROUP:
      const newBusinessGroup = normalizeBusinessGroup(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newBusinessGroup.id]: newBusinessGroup,
        },
        activeIds: [...state.activeIds, newBusinessGroup.id],
        totalCount: state.totalCount + 1,
        loading: false,
        error: null,
      };

    case BUSINESSGROUP_ACTION_TYPES.UPDATE_BUSINESSGROUP:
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

    case BUSINESSGROUP_ACTION_TYPES.DELETE_BUSINESSGROUP:
    case BUSINESSGROUP_ACTION_TYPES.SINGLE_HARD_DELETE_BUSINESSGROUP:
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

    case BUSINESSGROUP_ACTION_TYPES.MULTIHARD_DELETE_BUSINESSGROUP:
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

    case BUSINESSGROUP_ACTION_TYPES.MULTISOFT_DELETE_BUSINESSGROUP:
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

    case BUSINESSGROUP_ACTION_TYPES.MULTI_RECOVER_BUSINESSGROUP:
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

    case BUSINESSGROUP_ACTION_TYPES.SINGLE_RECOVER_BUSINESSGROUP:
      const recoverId = action.payload;
      const recoverBusinessGroup = state.trash[recoverId];
      return {
        ...state,
        entities: {
          ...state.entities,
          [recoverId]: recoverBusinessGroup,
        },
        activeIds: [...state.activeIds, recoverId],
        trashIds: state.trashIds.filter((id) => id !== recoverId),
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([id]) => id !== recoverId)
        ),
        loading: false,
        error: null,
      };

    case BUSINESSGROUP_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case BUSINESSGROUP_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};