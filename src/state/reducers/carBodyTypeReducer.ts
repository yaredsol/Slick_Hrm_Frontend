import { CARBODYTYPE_ACTION_TYPES } from "../actiontypes";
import { CARBODYTYPE_STATE, ACTION_CARBODYTYPE, CARBODYTYPE } from "../actions/actionCarBodyType";

const initialState: CARBODYTYPE_STATE = {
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

const normalizeCarBodyType = (data: any): CARBODYTYPE => ({
  id: data.id,
  carBodyTypeName: data.carBodyTypeName,
  daysUntilHardDelete: data.daysUntilHardDelete, 
});

export const carBodyTypeReducer = (
  state: CARBODYTYPE_STATE = initialState,
  action: ACTION_CARBODYTYPE
): CARBODYTYPE_STATE => {
  switch (action.type) {
    case CARBODYTYPE_ACTION_TYPES.FETCH_ALL_CARBODYTYPE:
      const all = action.payload.map(normalizeCarBodyType);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };
    case CARBODYTYPE_ACTION_TYPES.FETCH_TRASH_CARBODYTYPE_COUNT:
      return {
        ...state,
        trashCount: action.payload, // Assuming payload is the count number
        loading: false,
        error: null,
      };
    case CARBODYTYPE_ACTION_TYPES.FETCH_TRASH_CARBODYTYPES:
      const trash = action.payload.map(normalizeCarBodyType);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case CARBODYTYPE_ACTION_TYPES.FETCH_CARBODYTYPE:
      const fetched = action.payload.map(normalizeCarBodyType);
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

    case CARBODYTYPE_ACTION_TYPES.FETCH_BY_ID_CARBODYTYPE:
      const single = normalizeCarBodyType(action.payload);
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

    case CARBODYTYPE_ACTION_TYPES.CREATE_CARBODYTYPE:
      const newCarBodyType = normalizeCarBodyType(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newCarBodyType.id]: newCarBodyType,
        },
        activeIds: [...state.activeIds, newCarBodyType.id],
        totalCount: state.totalCount + 1,
        loading: false,
        error: null,
      };

    case CARBODYTYPE_ACTION_TYPES.UPDATE_CARBODYTYPE:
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

    case CARBODYTYPE_ACTION_TYPES.DELETE_CARBODYTYPE:
    case CARBODYTYPE_ACTION_TYPES.SINGLE_HARD_DELETE_CARBODYTYPE:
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

    case CARBODYTYPE_ACTION_TYPES.MULTIHARD_DELETE_CARBODYTYPE:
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

    case CARBODYTYPE_ACTION_TYPES.MULTISOFT_DELETE_CARBODYTYPE:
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

    case CARBODYTYPE_ACTION_TYPES.MULTI_RECOVER_CARBODYTYPE:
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

    case CARBODYTYPE_ACTION_TYPES.SINGLE_RECOVER_CARBODYTYPE:
      const recoverId = action.payload;
      const recoverCarBodyType = state.trash[recoverId];
      return {
        ...state,
        entities: {
          ...state.entities,
          [recoverId]: recoverCarBodyType,
        },
        activeIds: [...state.activeIds, recoverId],
        trashIds: state.trashIds.filter((id) => id !== recoverId),
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([id]) => id !== recoverId)
        ),
        loading: false,
        error: null,
      };

    case CARBODYTYPE_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case CARBODYTYPE_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};