import { PAYMENTMETHOD_ACTION_TYPES } from "../actiontypes";

export interface PAYMENTMETHOD {
  id: string;
  methodName: string;
  description: string;
  daysUntilHardDelete: number;
  
}

export interface PAYMENTMETHOD_STATE {
  entities: Record<string, PAYMENTMETHOD>;
  trash: Record<string, PAYMENTMETHOD>;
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
  type: typeof PAYMENTMETHOD_ACTION_TYPES.FETCH_ALL_PAYMENTMETHOD;
  payload: PAYMENTMETHOD[];
}

interface FetchTrashCountAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.FETCH_TRASH_PAYMENTMETHOD_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.FETCH_TRASH_PAYMENTMETHODS;
  payload: PAYMENTMETHOD[];
}

interface FetchPaymentMethodAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.FETCH_PAYMENTMETHOD;
  payload: PAYMENTMETHOD[];
}

interface FetchByIdAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.FETCH_BY_ID_PAYMENTMETHOD;
  payload: PAYMENTMETHOD;
}

interface CreateAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.CREATE_PAYMENTMETHOD;
  payload: PAYMENTMETHOD;
}

interface UpdateAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.UPDATE_PAYMENTMETHOD;
  payload: {
    id: string;
    updatedData: Partial<PAYMENTMETHOD>;
  };
}

interface DeleteAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.DELETE_PAYMENTMETHOD;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.MULTIHARD_DELETE_PAYMENTMETHOD;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.MULTISOFT_DELETE_PAYMENTMETHOD;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.MULTI_RECOVER_PAYMENTMETHOD;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.SINGLE_RECOVER_PAYMENTMETHOD;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENTMETHOD;
  payload: string;
}

interface SetLoadingAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof PAYMENTMETHOD_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_PAYMENTMETHOD =
  | FetchAllAction
  | FetchTrashCountAction
  | FetchTrashAction
  | FetchPaymentMethodAction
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
