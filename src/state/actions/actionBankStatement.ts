import { BANK_STATEMENT_ACTION_TYPES } from "../actiontypes";

export interface BANK_STATEMENT {
  id: string;
  creditAmount: number;
  debitAmount: number;
  balance: number;
  reason: string;
  daysUntilHardDelete: number;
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

interface FetchAllAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.FETCH_ALL_BANK_STATEMENT;
  payload: BANK_STATEMENT[];
}

interface FetchBankStatementTrashCountAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.FETCH_TRASH_BANK_STATEMENT_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.FETCH_TRASH_BANK_STATEMENTS;
  payload: BANK_STATEMENT[];
}

interface FetchBankStatementAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.FETCH_BANK_STATEMENT;
  payload: BANK_STATEMENT[];
}

interface FetchByIdAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.FETCH_BY_ID_BANK_STATEMENT;
  payload: BANK_STATEMENT;
}

interface CreateAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.CREATE_BANK_STATEMENT;
  payload: BANK_STATEMENT;
}

interface UpdateAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.UPDATE_BANK_STATEMENT;
  payload: {
    id: string;
    updatedData: Partial<BANK_STATEMENT>;
  };
}

interface DeleteAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.DELETE_BANK_STATEMENT;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.MULTIHARD_DELETE_BANK_STATEMENT;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.MULTISOFT_DELETE_BANK_STATEMENT;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.MULTI_RECOVER_BANK_STATEMENT;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.SINGLE_RECOVER_BANK_STATEMENT;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof BANK_STATEMENT_ACTION_TYPES.SINGLE_HARD_DELETE_BANK_STATEMENT;
  payload: string;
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
  | FetchAllAction
  | FetchBankStatementTrashCountAction
  | FetchTrashAction
  | FetchBankStatementAction
  | FetchByIdAction
  | CreateAction
  | UpdateAction
  | DeleteAction
  | MultiHardDeleteAction
  | MultiSoftDeleteAction
  | MultiRecoverAction
  | SingleRecoverAction
  | SingleHardDeleteAction
  | SetLoadingAction
  | SetErrorAction;