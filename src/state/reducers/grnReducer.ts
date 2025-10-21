import { GRN_ACTION_TYPES } from "../actiontypes";
import { GRN_STATE, ACTION_GRN, GRN } from "../actions/actionGRN";

const initialState: GRN_STATE = {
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

const normalizeGRN = (data: any): GRN => ({
  id:data.id,
  companyId: data.companyId,
  companyName:data.companyName,
  branchName:data.branchName,
  branchId: data.branchId,  
  isCashSales:data.isCashSales,
  transportPerformaId: data.transportPerformaId,
  totalQuantity:data.totalQuantity,
  grnNumber:data.grnNumber,
  transportInvoiceNo:data.transportInvoiceNo,
  signedDocument: data.signedDocument,
  status:data.status,
  grnItems:data.grnItems,
  rejectionReason:data.rejectionReason,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const grnReducer = (
  state: GRN_STATE = initialState,
  action: ACTION_GRN
): GRN_STATE => {
  switch (action.type) {
    case GRN_ACTION_TYPES.FETCH_ALL_GRN:
      const all = action.payload.map(normalizeGRN);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case GRN_ACTION_TYPES.FETCH_TRASH_GRN_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case GRN_ACTION_TYPES.FETCH_TRASH_GRNS:
      const trash = action.payload.map(normalizeGRN);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case GRN_ACTION_TYPES.FETCH_GRN:
      const fetched = action.payload.map(normalizeGRN);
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

    case GRN_ACTION_TYPES.FETCH_BY_ID_GRN:
      const single = normalizeGRN(action.payload);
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

    case GRN_ACTION_TYPES.CREATE_GRN:
      const newItem = normalizeGRN(action.payload);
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

    case GRN_ACTION_TYPES.UPDATE_GRN:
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
    case GRN_ACTION_TYPES.FETCH_AVAILABLE_GRN_ITEMS:
      return {
        ...state,
        availableItems: action.payload,
      };

    case GRN_ACTION_TYPES.DELETE_GRN:
    case GRN_ACTION_TYPES.SINGLE_HARD_DELETE_GRN:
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

    case GRN_ACTION_TYPES.MULTIHARD_DELETE_GRN:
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

    case GRN_ACTION_TYPES.MULTISOFT_DELETE_GRN:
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

    case GRN_ACTION_TYPES.MULTI_RECOVER_GRN:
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

    case GRN_ACTION_TYPES.SINGLE_RECOVER_GRN:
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

    case GRN_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case GRN_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};