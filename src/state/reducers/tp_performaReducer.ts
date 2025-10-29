import { TRANSPORT_PERFORMA_ACTION_TYPES } from "../actiontypes";
import {
  TRANSPORT_PERFORMA,
  TRANSPORT_PERFORMA_STATE,
  ACTION_TRANSPORT_PERFORMA,
} from "../actions/actionTransportPerforma";

const initialState: TRANSPORT_PERFORMA_STATE = {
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

const normalizeTransportPerforma = (data: any): TRANSPORT_PERFORMA => ({
  id: data.id,
  customerId: data.customerId,
  pickupAddress: data.pickupAddress,
  customerName:data.customerName,
  toCompanyId:data.toCompanyId,
  shipmentDocument: data.shipmentDocument,
  deliveryOrderDocument:data.deliveryOrderDocument,
  toCompanyName: data.toCompanyName,
  onBehalfCompanyName: data.onBehalfCompanyName,
  deliveryAddress: data.deliveryAddress,
  onBehalfcompanyId: data.onBehalfcompanyId,
  requestedPickupDate: data.requestedPickupDate,
  deliveryDeadline: data.deliveryDeadline,
  paymentDue: data.paymentDue,
  shipmentLoadingDate: data.shipmentLoadingDate,
  isCashSales: data.isCashSales,
  totalPayemntCollected: data.totalPayemntCollected,
  totalPayemntUncollected: data.totalPayemntUncollected,
  remaningPercentile: data.remaningPercentile,
  invoiceNo: data.invoiceNo,
  customerStatus: data.customerStatus,
  authorizedStatus:data.authorizedStatus,
  approvedStatus:data.approvedStatus ,
  checkedStatus:data.checkedStatus,
  authorizedBy: data.authorizedBy,
  approvedBy: data.approvedBy,
  checkedBy: data.checkedBy,
  daysUntilHardDelete: data.daysUntilHardDelete,
  transportCarItems: data.transportCarItems || [],
  cancellationPolicyIds: data.cancellationPolicyIds || [],
  companyAccountIds: data.companyAccountIds || [],
  paymentMethodIds: data.paymentMethodIds || [],
  specialInstructionIds: data.specialInstructionIds || [],
  termAndConditionIds: data.termAndConditionIds || [],
  rejectionReason: data.rejectionReason,
  carriersIds: data.carriersIds || [],
});

export const transportPerformaReducer = (
  state: TRANSPORT_PERFORMA_STATE = initialState,
  action: ACTION_TRANSPORT_PERFORMA
): TRANSPORT_PERFORMA_STATE => {
  switch (action.type) {
    case TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_ALL_TRANSPORT_PERFORMA:
      const all = action.payload.map(normalizeTransportPerforma);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_TRASH_TRANSPORT_PERFORMA_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_TRASH_TRANSPORT_PERFORMAS:
      const trash = action.payload.map(normalizeTransportPerforma);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_TRANSPORT_PERFORMA:
      const fetched = action.payload.map(normalizeTransportPerforma);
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

    case TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_BY_ID_TRANSPORT_PERFORMA:
      const single = normalizeTransportPerforma(action.payload);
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

    case TRANSPORT_PERFORMA_ACTION_TYPES.CREATE_TRANSPORT_PERFORMA:
      const newItem = normalizeTransportPerforma(action.payload);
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

    case TRANSPORT_PERFORMA_ACTION_TYPES.UPDATE_TRANSPORT_PERFORMA:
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

    case TRANSPORT_PERFORMA_ACTION_TYPES.DELETE_TRANSPORT_PERFORMA:
    case TRANSPORT_PERFORMA_ACTION_TYPES.SINGLE_HARD_DELETE_TRANSPORT_PERFORMA:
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

    case TRANSPORT_PERFORMA_ACTION_TYPES.MULTIHARD_DELETE_TRANSPORT_PERFORMA:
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

    case TRANSPORT_PERFORMA_ACTION_TYPES.MULTISOFT_DELETE_TRANSPORT_PERFORMA:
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

    case TRANSPORT_PERFORMA_ACTION_TYPES.MULTI_RECOVER_TRANSPORT_PERFORMA:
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

    case TRANSPORT_PERFORMA_ACTION_TYPES.SINGLE_RECOVER_TRANSPORT_PERFORMA:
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

    case TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};