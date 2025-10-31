import { LOAN_ACTION_TYPES } from "../actiontypes";
import { LOAN_STATE, ACTION_LOAN, LOAN } from "../actions/actionLoan";

const initialState: LOAN_STATE = {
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

const normalizeLOAN = (data: any): LOAN => ({
  id: data.id,
  toCompany: data.toCompany,
  companyAccountId: data.companyAccountId,
  companyAccountName:data.companyAccountName,
  amount: data.amount,
  loanFrom: data.loanFrom,
  status: data.status,
  rejectionReason:data.rejectionReason,
  sleepAttachment: data.sleepAttachment,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const loanReducer = (
  state: LOAN_STATE = initialState,
  action: ACTION_LOAN
): LOAN_STATE => {
  switch (action.type) {
    case LOAN_ACTION_TYPES.FETCH_ALL_LOAN:
      const all = (action.payload as LOAN[]).map(normalizeLOAN);
      return {
        ...state,
        entities: all.reduce((acc: Record<string, LOAN>, item: LOAN) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item: LOAN) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case LOAN_ACTION_TYPES.FETCH_TRASH_LOAN_COUNT:
      return {
        ...state,
        trashCount: action.payload as number,
        loading: false,
        error: null,
      };

    case LOAN_ACTION_TYPES.FETCH_TRASH_LOANS:
      const trash = (action.payload as LOAN[]).map(normalizeLOAN);
      return {
        ...state,
        trash: trash.reduce((acc: Record<string, LOAN>, item: LOAN) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item: LOAN) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case LOAN_ACTION_TYPES.FETCH_LOAN:
      const fetched = (action.payload as LOAN[]).map(normalizeLOAN);
      return {
        ...state,
        entities: {
          ...state.entities,
          ...fetched.reduce((acc: Record<string, LOAN>, item: LOAN) => ({ ...acc, [item.id]: item }), {}),
        },
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case LOAN_ACTION_TYPES.FETCH_BY_ID_LOAN:
      const single = normalizeLOAN(action.payload as LOAN);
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

    case LOAN_ACTION_TYPES.CREATE_LOAN:
      const newItem = normalizeLOAN(action.payload as LOAN);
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

    case LOAN_ACTION_TYPES.UPDATE_LOAN:
      const { id, updatedData } = action.payload as { id: string; updatedData: Partial<LOAN> };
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

    case LOAN_ACTION_TYPES.DELETE_LOAN:
    case LOAN_ACTION_TYPES.SINGLE_HARD_DELETE_LOAN:
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => key !== (action.payload as string))
        ),
        activeIds: state.activeIds.filter((cid) => cid !== (action.payload as string)),
        totalCount: state.totalCount - 1,
        loading: false,
        error: null,
      };

    case LOAN_ACTION_TYPES.MULTIHARD_DELETE_LOAN:
      const idsToDelete = action.payload as string[];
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

    case LOAN_ACTION_TYPES.MULTISOFT_DELETE_LOAN:
      const softDeleted = action.payload as string[];
      const newTrash = softDeleted.reduce(
        (acc: Record<string, LOAN>, id: string) => ({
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

    case LOAN_ACTION_TYPES.MULTI_RECOVER_LOAN:
      const recoveredIds = action.payload as string[];
      const recovered = recoveredIds.reduce(
        (acc: Record<string, LOAN>, id: string) => ({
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

    case LOAN_ACTION_TYPES.SINGLE_RECOVER_LOAN:
      const recoverId = action.payload as string;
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

    case LOAN_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload as boolean,
      };

    case LOAN_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload as string | null,
        loading: false,
      };

    default:
      return state;
  }
};