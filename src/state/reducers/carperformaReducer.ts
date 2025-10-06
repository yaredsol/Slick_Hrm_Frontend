import { CARPERFORMA_ACTION_TYPES } from "../actiontypes";
import { CARPERFORMA_STATE, ACTION_CARPERFORMA, CARPERFORMA } from "../actions/actionCarPerforma";

const initialState: CARPERFORMA_STATE = {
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

const normalizeCarPerforma = (data: any): CARPERFORMA => ({
  id: data.id,
  customerId: data.customerId,
  invoiceNumber: data.invoiceNumber,
  onBehalfCompanyId: data.onBehalfCompanyId,
  onBehalfCompanyName:data.onBehalfCompanyName,
  toCompanyIdId: data.toCompanyIdId,
  customerName: data.customerName,
  companyName: data.companyName,
  status: data.status,
  isCashSales:data.isCashSales,
  totalPayemntCollected: data.totalPayemntCollected,
  totalPayemntUncollected: data.totalPayemntUncollected,
  remaningPercentile: data.remaningPercentile,
  authorizedStatus: data.authorizedStatus || false,
  approvedStatus: data.approvedStatus || false,
  checkedStatus: data.checkedStatus || false,
  authorizedBy: data.authorizedBy,
  approvedBy: data.approvedBy,
  checkedBy: data.checkedBy,
  daysUntilHardDelete: data.daysUntilHardDelete || 45,
  cancellationPolicyIds: data.cancellationPolicyIds || [],
  companyAccountIds: data.companyAccountIds || [],
  paymentMethodIds: data.paymentMethodIds || [],
  specialInstructionIds: data.specialInstructionIds || [],
  termAndConditionIds: data.termAndConditionIds || [],
  carItems: data.carItems || [],
  rejectionReason: data.rejectionReason,
  approvalDocument: data.approvalDocument,
});

export const carPerformaReducer = (
  state: CARPERFORMA_STATE = initialState,
  action: ACTION_CARPERFORMA
): CARPERFORMA_STATE => {
  switch (action.type) {
    case CARPERFORMA_ACTION_TYPES.FETCH_ALL_CARPERFORMA:
      const all = action.payload.map(normalizeCarPerforma);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case CARPERFORMA_ACTION_TYPES.FETCH_TRASH_CARPERFORMAS:
      const trash = action.payload.map(normalizeCarPerforma);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case CARPERFORMA_ACTION_TYPES.FETCH_TRASH_CARPERFORMA_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case CARPERFORMA_ACTION_TYPES.FETCH_CARPERFORMA:
      const fetched = action.payload.map(normalizeCarPerforma);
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

    case CARPERFORMA_ACTION_TYPES.FETCH_BY_ID_CARPERFORMA:
      const single = normalizeCarPerforma(action.payload);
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

    case CARPERFORMA_ACTION_TYPES.CREATE_CARPERFORMA:
      const newItem = normalizeCarPerforma(action.payload);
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

    case CARPERFORMA_ACTION_TYPES.UPDATE_CARPERFORMA:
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

    case CARPERFORMA_ACTION_TYPES.DELETE_CARPERFORMA:
    case CARPERFORMA_ACTION_TYPES.SINGLE_HARD_DELETE_CARPERFORMA:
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

    case CARPERFORMA_ACTION_TYPES.MULTIHARD_DELETE_CARPERFORMA:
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

    case CARPERFORMA_ACTION_TYPES.MULTISOFT_DELETE_CARPERFORMA:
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

    case CARPERFORMA_ACTION_TYPES.MULTI_RECOVER_CARPERFORMA:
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

    case CARPERFORMA_ACTION_TYPES.SINGLE_RECOVER_CARPERFORMA:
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

    case CARPERFORMA_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case CARPERFORMA_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};