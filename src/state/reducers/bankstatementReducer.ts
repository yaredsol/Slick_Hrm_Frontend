import { BANK_STATEMENT_ACTION_TYPES } from "../actiontypes";
import { BANK_STATEMENT_STATE, ACTION_BANK_STATEMENT, BANK_STATEMENT } from "../actions/actionBankStatement";

const initialState: BANK_STATEMENT_STATE = {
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

const normalizeBankStatement = (data: any): BANK_STATEMENT => ({
  id: data.id,
  creditAmount: data.creditAmount,
  debitAmount: data.debitAmount,
  balance: data.balance,
  reason: data.reason,
  daysUntilHardDelete: data.daysUntilHardDelete
});

export const bankStatementReducer = (
  state: BANK_STATEMENT_STATE = initialState,
  action: ACTION_BANK_STATEMENT
): BANK_STATEMENT_STATE => {
  switch (action.type) {
    case BANK_STATEMENT_ACTION_TYPES.FETCH_ALL_BANK_STATEMENT:
      const all = action.payload.map(normalizeBankStatement);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };
    case BANK_STATEMENT_ACTION_TYPES.FETCH_TRASH_BANK_STATEMENT_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };
    case BANK_STATEMENT_ACTION_TYPES.FETCH_TRASH_BANK_STATEMENTS:
      const trash = action.payload.map(normalizeBankStatement);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case BANK_STATEMENT_ACTION_TYPES.FETCH_BANK_STATEMENT:
      const fetched = action.payload.map(normalizeBankStatement);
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

    case BANK_STATEMENT_ACTION_TYPES.FETCH_BY_ID_BANK_STATEMENT:
      const single = normalizeBankStatement(action.payload);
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

    case BANK_STATEMENT_ACTION_TYPES.CREATE_BANK_STATEMENT:
      const newStatement = normalizeBankStatement(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newStatement.id]: newStatement,
        },
        activeIds: [...state.activeIds, newStatement.id],
        totalCount: state.totalCount + 1,
        loading: false,
        error: null,
      };

    case BANK_STATEMENT_ACTION_TYPES.UPDATE_BANK_STATEMENT:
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

    case BANK_STATEMENT_ACTION_TYPES.DELETE_BANK_STATEMENT:
    case BANK_STATEMENT_ACTION_TYPES.SINGLE_HARD_DELETE_BANK_STATEMENT:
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

    case BANK_STATEMENT_ACTION_TYPES.MULTIHARD_DELETE_BANK_STATEMENT:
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

    case BANK_STATEMENT_ACTION_TYPES.MULTISOFT_DELETE_BANK_STATEMENT:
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

    case BANK_STATEMENT_ACTION_TYPES.MULTI_RECOVER_BANK_STATEMENT:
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

    case BANK_STATEMENT_ACTION_TYPES.SINGLE_RECOVER_BANK_STATEMENT:
      const recoverId = action.payload;
      const recoverStatement = state.trash[recoverId];
      return {
        ...state,
        entities: {
          ...state.entities,
          [recoverId]: recoverStatement,
        },
        activeIds: [...state.activeIds, recoverId],
        trashIds: state.trashIds.filter((id) => id !== recoverId),
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([id]) => id !== recoverId)
        ),
        loading: false,
        error: null,
      };

    case BANK_STATEMENT_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case BANK_STATEMENT_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};