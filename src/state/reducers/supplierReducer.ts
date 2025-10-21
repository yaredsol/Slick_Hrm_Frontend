import { SUPPLIER_ACTION_TYPES } from "../actiontypes";
import { SUPPLIER_STATE, ACTION_SUPPLIER, SUPPLIER } from "../actions/actionSupplier";

const initialState: SUPPLIER_STATE = {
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

const normalizeSupplier = (data: any): SUPPLIER => ({
  id: data.id,
  name: data.name,
  address:data.address,
  website: data.website,
  email: data.email,
  mobileNo: data.mobileNo,
  officePhone: data.officePhone,
  tinNo: data.tinNo,
  supplierTypeId: data.supplierTypeId,
  supplierTypeName:data.supplierTypeName,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const supplierReducer = (
  state: SUPPLIER_STATE = initialState,
  action: ACTION_SUPPLIER
): SUPPLIER_STATE => {
  switch (action.type) {
    case SUPPLIER_ACTION_TYPES.FETCH_ALL_SUPPLIER:
      const all = action.payload.map(normalizeSupplier);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case SUPPLIER_ACTION_TYPES.FETCH_TRASH_SUPPLIER_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case SUPPLIER_ACTION_TYPES.FETCH_TRASH_SUPPLIER:
  const trash = (action.payload ?? []).map(normalizeSupplier);
  return {
    ...state,
    trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
    trashIds: trash.map((item) => item.id),
    loading: false,
    error: null,
    lastUpdated: Date.now(),
  };
    case SUPPLIER_ACTION_TYPES.FETCH_SUPPLIER:
      const fetched = action.payload.map(normalizeSupplier);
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

    case SUPPLIER_ACTION_TYPES.FETCH_BY_ID_SUPPLIER:
      const single = normalizeSupplier(action.payload);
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

    case SUPPLIER_ACTION_TYPES.CREATE_SUPPLIER:
      const newItem = normalizeSupplier(action.payload);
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

    case SUPPLIER_ACTION_TYPES.UPDATE_SUPPLIER:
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

    case SUPPLIER_ACTION_TYPES.DELETE_SUPPLIER:
    case SUPPLIER_ACTION_TYPES.SINGLE_HARD_DELETE_SUPPLIER:
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => key !== action.payload)
        ),
        activeIds: state.activeIds.filter((sid) => sid !== action.payload),
        totalCount: state.totalCount - 1,
        loading: false,
        error: null,
      };

    case SUPPLIER_ACTION_TYPES.MULTIHARD_DELETE_SUPPLIER:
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

    case SUPPLIER_ACTION_TYPES.MULTISOFT_DELETE_SUPPLIER:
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

    case SUPPLIER_ACTION_TYPES.MULTI_RECOVER_SUPPLIER:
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

    case SUPPLIER_ACTION_TYPES.SINGLE_RECOVER_SUPPLIER:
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

    case SUPPLIER_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case SUPPLIER_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};
