import { PAYMENT_COLLECTION_ACTION_TYPES } from "../actiontypes";
import { PAYMENT_COLLECTION_STATE, ACTION_PAYMENT_COLLECTION, PAYMENT_COLLECTION } from "../actions/actionPaymentCollection";

const initialState: PAYMENT_COLLECTION_STATE = {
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

const normalizePaymentCollection = (data: any): PAYMENT_COLLECTION => ({
  id: data.id,
  transportPerformaId: data.transportPerformaId,
  companyId: data.companyId,
  companyAccountId: data.companyAccountId,
  amount: data.amount,
  settledDate: data.settledDate,
  carSalesId: data.carSalesId,
  carPerformaId: data.carPerformaId,
  note: data.note,
  status: data.status,
  sleepAttachment: data.sleepAttachment,
  invoiceNumber: data.invoiceNumber,
  carPerformaInvoiceNumber:data.carPerformaInvoiceNumber,
  carSaleNumber: data.carSaleNumber,
  companyName: data.companyName,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const paymentCollectionReducer = (
  state: PAYMENT_COLLECTION_STATE = initialState,
  action: ACTION_PAYMENT_COLLECTION
): PAYMENT_COLLECTION_STATE => {
  switch (action.type) {
    case PAYMENT_COLLECTION_ACTION_TYPES.FETCH_ALL_PAYMENT_COLLECTION:
      const all = action.payload.map(normalizePaymentCollection);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case PAYMENT_COLLECTION_ACTION_TYPES.FETCH_TRASH_PAYMENT_COLLECTION_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case PAYMENT_COLLECTION_ACTION_TYPES.FETCH_TRASH_PAYMENT_COLLECTIONS:
      const trash = action.payload.map(normalizePaymentCollection);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

  case PAYMENT_COLLECTION_ACTION_TYPES.FETCH_PAYMENT_COLLECTION:
  const fetchedGeneral = action.payload.map(normalizePaymentCollection); 
  const fetchedGeneralIds = fetchedGeneral.map(item => item.id); 
  return {
    ...state,
    entities: {
      ...state.entities,
      ...fetchedGeneral.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
    },
    activeIds: [...new Set([...state.activeIds, ...fetchedGeneralIds])], 
    loading: false,
    error: null,
    lastUpdated: Date.now(),
  };

    case PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_ID_PAYMENT_COLLECTION:
      const single = normalizePaymentCollection(action.payload);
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

    case PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_TRANSPORT_PERFORMA:
    case PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_CAR_SALES:
    case PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_CAR_PERFORMA:
      const fetchedByFk = action.payload.map(normalizePaymentCollection);
      const fetchedFkIds = fetchedByFk.map(item => item.id); 
      return {
        ...state,
        entities: {
          ...state.entities,
          ...fetchedByFk.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        },
        activeIds: [...new Set([...state.activeIds, ...fetchedFkIds])], 
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
  



    case PAYMENT_COLLECTION_ACTION_TYPES.CREATE_PAYMENT_COLLECTION:
      const newItem = normalizePaymentCollection(action.payload);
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

    case PAYMENT_COLLECTION_ACTION_TYPES.UPDATE_PAYMENT_COLLECTION:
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

    case PAYMENT_COLLECTION_ACTION_TYPES.DELETE_PAYMENT_COLLECTION:
    case PAYMENT_COLLECTION_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENT_COLLECTION:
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

    case PAYMENT_COLLECTION_ACTION_TYPES.MULTIHARD_DELETE_PAYMENT_COLLECTION:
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

    case PAYMENT_COLLECTION_ACTION_TYPES.MULTISOFT_DELETE_PAYMENT_COLLECTION:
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

    case PAYMENT_COLLECTION_ACTION_TYPES.MULTI_RECOVER_PAYMENT_COLLECTION:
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

    case PAYMENT_COLLECTION_ACTION_TYPES.SINGLE_RECOVER_PAYMENT_COLLECTION:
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

    case PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};