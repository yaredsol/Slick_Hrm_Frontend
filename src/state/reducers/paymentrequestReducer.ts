import { PAYMENT_REQUEST_ACTION_TYPES } from "../actiontypes";
import { PAYMENT_REQUEST_STATE, ACTION_PAYMENT_REQUEST, PAYMENT_REQUEST } from "../actions/actionPaymentRequest";

const initialState: PAYMENT_REQUEST_STATE = {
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

const normalizePaymentRequest = (data: any): PAYMENT_REQUEST => ({
  id: data.id,
  transportPerformaId: data.transportPerformaId,
  invoiceNumber:data.invoiceNumber,
  companyId: data.companyId,
  companyName:data.companyName,
  companyAccountId: data.companyAccountId,
  companyAccountName: data.companyAccountName,
  requestName: data.requestName,
  rejectionReason:data.rejectionReason,
  amount: data.amount,
  reason: data.reason,
  checkedStatus: data.checkedStatus,
  approvedStatus: data.approvedStatus,
  authorizedStatus: data.authorizedStatus,
  settlementStatus: data.settlementStatus,
  settledAmount: data.settledAmount,
  remainingAmount: data.remainingAmount,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const paymentRequestReducer = (
  state: PAYMENT_REQUEST_STATE = initialState,
  action: ACTION_PAYMENT_REQUEST
): PAYMENT_REQUEST_STATE => {
  switch (action.type) {
    case PAYMENT_REQUEST_ACTION_TYPES.FETCH_ALL_PAYMENT_REQUEST:
      const all = action.payload.map(normalizePaymentRequest);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case PAYMENT_REQUEST_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUEST_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case PAYMENT_REQUEST_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUESTS:
      const trash = action.payload.map(normalizePaymentRequest);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case PAYMENT_REQUEST_ACTION_TYPES.FETCH_PAYMENT_REQUEST:
      const fetched = action.payload.map(normalizePaymentRequest);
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

    case PAYMENT_REQUEST_ACTION_TYPES.FETCH_BY_ID_PAYMENT_REQUEST:
      const single = normalizePaymentRequest(action.payload);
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

    case PAYMENT_REQUEST_ACTION_TYPES.CREATE_PAYMENT_REQUEST:
      const newItem = normalizePaymentRequest(action.payload);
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

    case PAYMENT_REQUEST_ACTION_TYPES.UPDATE_PAYMENT_REQUEST:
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

    case PAYMENT_REQUEST_ACTION_TYPES.DELETE_PAYMENT_REQUEST:
    case PAYMENT_REQUEST_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENT_REQUEST:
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

    case PAYMENT_REQUEST_ACTION_TYPES.MULTIHARD_DELETE_PAYMENT_REQUEST:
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

    case PAYMENT_REQUEST_ACTION_TYPES.MULTISOFT_DELETE_PAYMENT_REQUEST:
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

    case PAYMENT_REQUEST_ACTION_TYPES.MULTI_RECOVER_PAYMENT_REQUEST:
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

    case PAYMENT_REQUEST_ACTION_TYPES.SINGLE_RECOVER_PAYMENT_REQUEST:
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

    case PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};