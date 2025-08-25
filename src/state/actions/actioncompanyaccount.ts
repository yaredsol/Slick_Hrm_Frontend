import { COMPANY_ACCOUNT_ACTION_TYPES } from "../actiontypes";

export interface COMPANY_ACCOUNT {
  id: string;
  companyId: string;
  companyName?: string;
  accountName: string;
  bankName: string;
  bankAccountNumber: string;
  logo:string;
  daysUntilHardDelete: number;
}

export interface COMPANYACCOUNT_STATE {
  entities: Record<string, COMPANY_ACCOUNT>;
  trash: Record<string, COMPANY_ACCOUNT>;
  activeIds: string[];
  trashIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
  trashCount: number;
}

// Action interfaces
interface FetchAllCompanyAccountsAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.FETCH_ALL_COMPANY_ACCOUNTS;
  payload: COMPANY_ACCOUNT[];
}

interface FetchCompanyAccountTrashCountAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.FETCH_TRASH_COMPANY_ACCOUNT_COUNT;
  payload: number;
}

interface FetchTrashCompanyAccountsAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.FETCH_TRASH_COMPANY_ACCOUNTS;
  payload: COMPANY_ACCOUNT[];
}

interface FetchCompanyAccountAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.FETCH_COMPANY_ACCOUNT;
  payload: COMPANY_ACCOUNT;
}

interface FetchCompanyAccountByIdAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.FETCH_BY_ID_COMPANY_ACCOUNT;
  payload: COMPANY_ACCOUNT;
}

interface CreateCompanyAccountAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.CREATE_COMPANY_ACCOUNT;
  payload: COMPANY_ACCOUNT;
}

interface UpdateCompanyAccountAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.UPDATE_COMPANY_ACCOUNT;
  payload: {
    id: string;
    updatedData: Partial<COMPANY_ACCOUNT>;
  };
}

interface DeleteCompanyAccountAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.DELETE_COMPANY_ACCOUNT;
  payload: string;
}

interface MultiHardDeleteCompanyAccountsAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.MULTIHARD_DELETE_COMPANY_ACCOUNTS;
  payload: string[];
}

interface MultiSoftDeleteCompanyAccountsAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.MULTISOFT_DELETE_COMPANY_ACCOUNTS;
  payload: string[];
}

interface MultiRecoverCompanyAccountsAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.MULTI_RECOVER_COMPANY_ACCOUNTS;
  payload: string[];
}

interface SingleRecoverCompanyAccountAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.SINGLE_RECOVER_COMPANY_ACCOUNT;
  payload: string;
}

interface SingleHardDeleteCompanyAccountAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.SINGLE_HARD_DELETE_COMPANY_ACCOUNT;
  payload: string;
}

interface SetLoadingAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_COMPANY_ACCOUNT =
  | FetchAllCompanyAccountsAction
  | FetchCompanyAccountTrashCountAction
  | FetchTrashCompanyAccountsAction
  | FetchCompanyAccountAction
  | FetchCompanyAccountByIdAction
  | CreateCompanyAccountAction
  | UpdateCompanyAccountAction
  | DeleteCompanyAccountAction
  | MultiHardDeleteCompanyAccountsAction
  | MultiSoftDeleteCompanyAccountsAction
  | MultiRecoverCompanyAccountsAction
  | SingleRecoverCompanyAccountAction
  | SingleHardDeleteCompanyAccountAction
  | SetLoadingAction
  | SetErrorAction;