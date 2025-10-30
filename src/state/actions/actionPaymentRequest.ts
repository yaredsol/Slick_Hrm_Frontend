import { PAYMENT_REQUEST_ACTION_TYPES } from "../actiontypes";

export interface PAYMENT_REQUEST {
  id: string;
  transportPerformaId?: string;
  invoiceNumber?:string;
  requestName: string;
  companyId?: string;
  companyName?:string;
  companyAccountId?: string; 
  companyAccountName?: string;
  amount: number;
  reason: string;
  checkedStatus?: boolean;
  approvedStatus?: boolean;
  authorizedStatus?: boolean;
  settlementStatus?: string;
  settledAmount?: number;
  remainingAmount?: number;
  daysUntilHardDelete?: number;
  rejectionReason?:string;
}

export interface PAYMENT_REQUEST_STATE {
  entities: Record<string, PAYMENT_REQUEST>;
  trash: Record<string, PAYMENT_REQUEST>;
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
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.FETCH_ALL_PAYMENT_REQUEST;
  payload: PAYMENT_REQUEST[];
}

interface FetchPaymentTrashCountAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUEST_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUESTS;
  payload: PAYMENT_REQUEST[];
}

interface FetchPaymentAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.FETCH_PAYMENT_REQUEST;
  payload: PAYMENT_REQUEST[];
}

interface FetchByIdAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.FETCH_BY_ID_PAYMENT_REQUEST;
  payload: PAYMENT_REQUEST;
}

interface CreateAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.CREATE_PAYMENT_REQUEST;
  payload: PAYMENT_REQUEST;
}

interface UpdateAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.UPDATE_PAYMENT_REQUEST;
  payload: {
    id: string;
    updatedData: Partial<PAYMENT_REQUEST>;
  };
}

interface DeleteAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.DELETE_PAYMENT_REQUEST;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.MULTIHARD_DELETE_PAYMENT_REQUEST;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.MULTISOFT_DELETE_PAYMENT_REQUEST;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.MULTI_RECOVER_PAYMENT_REQUEST;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.SINGLE_RECOVER_PAYMENT_REQUEST;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENT_REQUEST;
  payload: string;
}

interface SetLoadingAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_PAYMENT_REQUEST =
  | FetchAllAction
  | FetchPaymentTrashCountAction
  | FetchTrashAction
  | FetchPaymentAction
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