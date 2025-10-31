import { PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES } from "../actiontypes";

export interface PAYMENT_REQUEST_SETTLEMENT {
  id: string;
  requestName?:string;
  paymentRequestId: string;
  amount: number;
  vendorName: string;
  vendorTin: string;
  vendorPhone: string;
  rejectionReason?: string;
  note?: string;
  status?: boolean;
  daysUntilHardDelete?: number;
}

export interface PAYMENT_REQUEST_SETTLEMENT_STATE {
  entities: Record<string, PAYMENT_REQUEST_SETTLEMENT>;
  trash: Record<string, PAYMENT_REQUEST_SETTLEMENT>;
  activeIds: string[];
  trashIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
  trashCount: number;
}

interface FetchAllAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_ALL_PAYMENT_REQUEST_SETTLEMENT;
  payload: PAYMENT_REQUEST_SETTLEMENT[];
}

interface FetchPaymentRequestSettlementTrashCountAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUEST_SETTLEMENT_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUEST_SETTLEMENTS;
  payload: PAYMENT_REQUEST_SETTLEMENT[];
}

interface FetchPaymentRequestSettlementAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_PAYMENT_REQUEST_SETTLEMENT;
  payload: PAYMENT_REQUEST_SETTLEMENT[];
}

interface FetchByIdAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_BY_ID_PAYMENT_REQUEST_SETTLEMENT;
  payload: PAYMENT_REQUEST_SETTLEMENT;
}

interface CreateAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.CREATE_PAYMENT_REQUEST_SETTLEMENT;
  payload: PAYMENT_REQUEST_SETTLEMENT;
}

interface UpdateAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.UPDATE_PAYMENT_REQUEST_SETTLEMENT;
  payload: {
    id: string;
    updatedData: Partial<PAYMENT_REQUEST_SETTLEMENT>;
  };
}

interface DeleteAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.DELETE_PAYMENT_REQUEST_SETTLEMENT;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.MULTIHARD_DELETE_PAYMENT_REQUEST_SETTLEMENT;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.MULTISOFT_DELETE_PAYMENT_REQUEST_SETTLEMENT;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.MULTI_RECOVER_PAYMENT_REQUEST_SETTLEMENT;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SINGLE_RECOVER_PAYMENT_REQUEST_SETTLEMENT;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENT_REQUEST_SETTLEMENT;
  payload: string;
}

interface SetLoadingAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_PAYMENT_REQUEST_SETTLEMENT =
  | FetchAllAction
  | FetchPaymentRequestSettlementTrashCountAction
  | FetchTrashAction
  | FetchPaymentRequestSettlementAction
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