import { LOAN_ACTION_TYPES } from "../actiontypes";

export interface LOAN {
  id: string;
  toCompany?: string;
  companyAccountName?: string;
  companyAccountId: string;
  amount: number;
  loanFrom: string;
  status?: boolean;
  sleepAttachment?: string;
   rejectionReason?: string;
  daysUntilHardDelete: number;
}

export interface LOAN_STATE {
  entities: Record<string, LOAN>;
  trash: Record<string, LOAN>;
  activeIds: string[];
  trashIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
  trashCount: number;
}

// Action interfaces
interface FetchAllAction {
  type: typeof LOAN_ACTION_TYPES.FETCH_ALL_LOAN;
  payload: LOAN[];
}

interface FetchLoanTrashCountAction {
  type: typeof LOAN_ACTION_TYPES.FETCH_TRASH_LOAN_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof LOAN_ACTION_TYPES.FETCH_TRASH_LOANS;
  payload: LOAN[];
}

interface FetchLoanAction {
  type: typeof LOAN_ACTION_TYPES.FETCH_LOAN;
  payload: LOAN[];
}

interface FetchByIdAction {
  type: typeof LOAN_ACTION_TYPES.FETCH_BY_ID_LOAN;
  payload: LOAN;
}

interface CreateAction {
  type: typeof LOAN_ACTION_TYPES.CREATE_LOAN;
  payload: LOAN;
}

interface UpdateAction {
  type: typeof LOAN_ACTION_TYPES.UPDATE_LOAN;
  payload: {
    id: string;
    updatedData: Partial<LOAN>;
  };
}

interface DeleteAction {
  type: typeof LOAN_ACTION_TYPES.DELETE_LOAN;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof LOAN_ACTION_TYPES.MULTIHARD_DELETE_LOAN;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof LOAN_ACTION_TYPES.MULTISOFT_DELETE_LOAN;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof LOAN_ACTION_TYPES.MULTI_RECOVER_LOAN;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof LOAN_ACTION_TYPES.SINGLE_RECOVER_LOAN;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof LOAN_ACTION_TYPES.SINGLE_HARD_DELETE_LOAN;
  payload: string;
}

interface SetLoadingAction {
  type: typeof LOAN_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof LOAN_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_LOAN =
  | FetchAllAction
  | FetchLoanTrashCountAction
  | FetchTrashAction
  | FetchLoanAction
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