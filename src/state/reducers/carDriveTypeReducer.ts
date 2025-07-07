import { CARDRIVETYPE_ACTION_TYPES } from "../actiontypes";
import { CARDRIVETYPE_STATE, ACTION_CARDRIVETYPE, CARDRIVETYPE } from "../actions/actionCarDriveType";

const initialState: CARDRIVETYPE_STATE = {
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

const normalizeCarDriveType = (data: any): CARDRIVETYPE => ({
  id: data.id,
  driveTypeName: data.driveTypeName,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const carDriveTypeReducer = (
  state: CARDRIVETYPE_STATE = initialState,
  action: ACTION_CARDRIVETYPE
): CARDRIVETYPE_STATE => {
  switch (action.type) {
    case CARDRIVETYPE_ACTION_TYPES.FETCH_ALL:
      const all = action.payload.map(normalizeCarDriveType);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case CARDRIVETYPE_ACTION_TYPES.FETCH_TRASH_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case CARDRIVETYPE_ACTION_TYPES.FETCH_TRASH:
      const trash = action.payload.map(normalizeCarDriveType);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case CARDRIVETYPE_ACTION_TYPES.FETCH:
      const fetched = action.payload.map(normalizeCarDriveType);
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

    case CARDRIVETYPE_ACTION_TYPES.FETCH_BY_ID:
      const single = normalizeCarDriveType(action.payload);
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

    case CARDRIVETYPE_ACTION_TYPES.CREATE:
      const newItem = normalizeCarDriveType(action.payload);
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

    case CARDRIVETYPE_ACTION_TYPES.UPDATE:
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

    case CARDRIVETYPE_ACTION_TYPES.DELETE:
    case CARDRIVETYPE_ACTION_TYPES.SINGLE_HARD_DELETE:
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

    case CARDRIVETYPE_ACTION_TYPES.MULTI_HARD_DELETE:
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

    case CARDRIVETYPE_ACTION_TYPES.MULTI_SOFT_DELETE:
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

    case CARDRIVETYPE_ACTION_TYPES.MULTI_RECOVER:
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

    case CARDRIVETYPE_ACTION_TYPES.SINGLE_RECOVER:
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

    case CARDRIVETYPE_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case CARDRIVETYPE_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};
