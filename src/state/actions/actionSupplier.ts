import { SUPPLIER_ACTION_TYPES } from "../actiontypes";

// Supplier entity interface
export interface SUPPLIER {
  id: string;
  name: string;
  address: string;
  website: string;
  email: string; 
  mobileNo?: string;
  officePhone?: string;
  tinNo?: string;
  supplierTypeId?: string;
  supplierTypeName: string;
  daysUntilHardDelete: number;
}

// Supplier state interface
export interface SUPPLIER_STATE {
  entities: Record<string, SUPPLIER>;
  trash: Record<string, SUPPLIER>;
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
  type: typeof SUPPLIER_ACTION_TYPES.FETCH_ALL_SUPPLIER;
  payload: SUPPLIER[];
}

interface FetchSupplierTrashCountAction {
  type: typeof SUPPLIER_ACTION_TYPES.FETCH_TRASH_SUPPLIER_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof SUPPLIER_ACTION_TYPES.FETCH_TRASH_SUPPLIER;
  payload: SUPPLIER[];
}

interface FetchSupplierAction {
  type: typeof SUPPLIER_ACTION_TYPES.FETCH_SUPPLIER;
  payload: SUPPLIER[];
}

interface FetchByIdAction {
  type: typeof SUPPLIER_ACTION_TYPES.FETCH_BY_ID_SUPPLIER;
  payload: SUPPLIER;
}

interface CreateAction {
  type: typeof SUPPLIER_ACTION_TYPES.CREATE_SUPPLIER;
  payload: SUPPLIER;
}

interface UpdateAction {
  type: typeof SUPPLIER_ACTION_TYPES.UPDATE_SUPPLIER;
  payload: {
    id: string;
    updatedData: Partial<SUPPLIER>;
  };
}

interface DeleteAction {
  type: typeof SUPPLIER_ACTION_TYPES.DELETE_SUPPLIER;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof SUPPLIER_ACTION_TYPES.MULTIHARD_DELETE_SUPPLIER;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof SUPPLIER_ACTION_TYPES.MULTISOFT_DELETE_SUPPLIER;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof SUPPLIER_ACTION_TYPES.MULTI_RECOVER_SUPPLIER;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof SUPPLIER_ACTION_TYPES.SINGLE_RECOVER_SUPPLIER;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof SUPPLIER_ACTION_TYPES.SINGLE_HARD_DELETE_SUPPLIER;
  payload: string;
}

interface SetLoadingAction {
  type: typeof SUPPLIER_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof SUPPLIER_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

// Combined action type
export type ACTION_SUPPLIER =
  | FetchAllAction
  | FetchSupplierTrashCountAction
  | FetchTrashAction
  | FetchSupplierAction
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
