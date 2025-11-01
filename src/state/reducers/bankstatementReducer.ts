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
  accountName:data.accountName,
  creditAmount: data.creditAmount,
  debitAmount: data.debitAmount,
  balance: data.balance,
  narriative: data.narriative,
  dateOfOrder: data.dateOfOrder,
  companyAccountId:data.companyAccountId,
});

export const bankStatementReducer = (
  state: BANK_STATEMENT_STATE = initialState,
  action: ACTION_BANK_STATEMENT
): BANK_STATEMENT_STATE => {
  switch (action.type) {
    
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