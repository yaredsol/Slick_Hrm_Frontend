import { CUSTOMER_ACTION_TYPES } from "../actiontypes";

export interface CUSTOMER {
  id: string;
  customerName: string;
  customerAddress?: string;
  website?: string;
  email?: string;
  mobileNo?: string;
  officePhone?: string;
  tinNo: string;
  daysUntilHardDelete: number;
}

export interface CUSTOMER_STATE {
  entities: Record<string, CUSTOMER>;
  trash: Record<string, CUSTOMER>;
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
  type: typeof CUSTOMER_ACTION_TYPES.FETCH_ALL_CUSTOMERS;
  payload: CUSTOMER[];
}

interface FetchCustomerTrashCountAction {
  type: typeof CUSTOMER_ACTION_TYPES.FETCH_TRASH_CUSTOMER_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CUSTOMER_ACTION_TYPES.FETCH_TRASH_CUSTOMERS;
  payload: CUSTOMER[];
}

interface FetchCustomerAction {
  type: typeof CUSTOMER_ACTION_TYPES.FETCH_CUSTOMER;
  payload: CUSTOMER[];
}

interface FetchByIdAction {
  type: typeof CUSTOMER_ACTION_TYPES.FETCH_BY_ID_CUSTOMER;
  payload: CUSTOMER;
}

interface CreateAction {
  type: typeof CUSTOMER_ACTION_TYPES.CREATE_CUSTOMER;
  payload: CUSTOMER;
}

interface UpdateAction {
  type: typeof CUSTOMER_ACTION_TYPES.UPDATE_CUSTOMER;
  payload: {
    id: string;
    updatedData: Partial<CUSTOMER>;
  };
}

interface DeleteAction {
  type: typeof CUSTOMER_ACTION_TYPES.DELETE_CUSTOMER;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CUSTOMER_ACTION_TYPES.MULTIHARD_DELETE_CUSTOMER;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CUSTOMER_ACTION_TYPES.MULTISOFT_DELETE_CUSTOMER;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CUSTOMER_ACTION_TYPES.MULTI_RECOVER_CUSTOMER;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CUSTOMER_ACTION_TYPES.SINGLE_RECOVER_CUSTOMER;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CUSTOMER_ACTION_TYPES.SINGLE_HARD_DELETE_CUSTOMER;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CUSTOMER_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CUSTOMER_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CUSTOMER =
  | FetchAllAction
  | FetchCustomerTrashCountAction
  | FetchTrashAction
  | FetchCustomerAction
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
