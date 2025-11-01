import { BANK_STATEMENT_ACTION_TYPES } from "../actiontypes";

export interface BANK_STATEMENT {
  id: string;
  creditAmount: number;
  debitAmount: number;
  balance: number;
  narriative: string;
  dateOfOrder:string
  companyAccountId:string;
  accountName:string;
}

export interface BANK_STATEMENT_STATE {
  entities: Record<string, BANK_STATEMENT>;
  trash: Record<string, BANK_STATEMENT>;
  activeIds: string[];
  trashIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
  trashCount: number;
}


interface FetchByIdAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.FETCH_BY_ID_BANK_STATEMENT;
  payload: BANK_STATEMENT;
}

interface SetLoadingAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_BANK_STATEMENT =
  | FetchByIdAction
  | SetLoadingAction
  | SetErrorAction;