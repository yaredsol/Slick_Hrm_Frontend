import { PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES } from "../actiontypes";
import { PAYMENT_REQUEST_SETTLEMENT_STATE, ACTION_PAYMENT_REQUEST_SETTLEMENT, PAYMENT_REQUEST_SETTLEMENT } from "../actions/actionPaymentRequestSettlement";

const initialState: PAYMENT_REQUEST_SETTLEMENT_STATE = {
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

const normalizeSettlement = (data: any): PAYMENT_REQUEST_SETTLEMENT => ({
  id: data.id,
  requestName:data.requestName,
  paymentRequestId: data.paymentRequestId,
  amount: data.amount,
  vendorName: data.vendorName,
  vendorTin: data.vendorTin,
  vendorPhone: data.vendorPhone,
  note: data.note,
  rejectionReason: data.rejectionReason,
  status: data.status,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const paymentRequestSettlementReducer = (
  state: PAYMENT_REQUEST_SETTLEMENT_STATE = initialState,
  action: ACTION_PAYMENT_REQUEST_SETTLEMENT
): PAYMENT_REQUEST_SETTLEMENT_STATE => {
  switch (action.type) {
    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_ALL_PAYMENT_REQUEST_SETTLEMENT:
      const all = action.payload.map(normalizeSettlement);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUEST_SETTLEMENT_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUEST_SETTLEMENTS:
      const trash = action.payload.map(normalizeSettlement);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_PAYMENT_REQUEST_SETTLEMENT:
      const fetched = action.payload.map(normalizeSettlement);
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

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_BY_ID_PAYMENT_REQUEST_SETTLEMENT:
      const single = normalizeSettlement(action.payload);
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

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.CREATE_PAYMENT_REQUEST_SETTLEMENT:
      const newItem = normalizeSettlement(action.payload);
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

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.UPDATE_PAYMENT_REQUEST_SETTLEMENT:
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

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.DELETE_PAYMENT_REQUEST_SETTLEMENT:
    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENT_REQUEST_SETTLEMENT:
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

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.MULTIHARD_DELETE_PAYMENT_REQUEST_SETTLEMENT:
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

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.MULTISOFT_DELETE_PAYMENT_REQUEST_SETTLEMENT:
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

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.MULTI_RECOVER_PAYMENT_REQUEST_SETTLEMENT:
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

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SINGLE_RECOVER_PAYMENT_REQUEST_SETTLEMENT:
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

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};