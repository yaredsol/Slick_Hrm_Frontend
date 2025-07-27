import { SUPPLIERTYPE_ACTION_TYPES } from "../actiontypes";

// Supplier entity interface
export interface SUPPLIERTYPE {
  id: string;
  typeName: string;
  daysUntilHardDelete: number;
}

// Supplier state interface
export interface SUPPLIERTYPE_STATE {
  entities: Record<string, SUPPLIERTYPE>;
  trash: Record<string, SUPPLIERTYPE>;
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
  type: typeof SUPPLIERTYPE_ACTION_TYPES.FETCH_ALL_SUPPLIERTYPE;
  payload: SUPPLIERTYPE[];
}

interface FetchSupplierTrashCountAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.FETCH_TRASH_SUPPLIERTYPE_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.FETCH_TRASH_SUPPLIERTYPE;
  payload: SUPPLIERTYPE[];
}

interface FetchSupplierAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.FETCH_SUPPLIERTYPE;
  payload: SUPPLIERTYPE[];
}

interface FetchByIdAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.FETCH_BY_ID_SUPPLIERTYPE;
  payload: SUPPLIERTYPE;
}

interface CreateAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.CREATE_SUPPLIERTYPE;
  payload: SUPPLIERTYPE;
}

interface UpdateAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.UPDATE_SUPPLIERTYPE;
  payload: {
    id: string;
    updatedData: Partial<SUPPLIERTYPE>;
  };
}

interface DeleteAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.DELETE_SUPPLIERTYPE;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.MULTIHARD_DELETE_SUPPLIERTYPE;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.MULTISOFT_DELETE_SUPPLIERTYPE;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.MULTI_RECOVER_SUPPLIERTYPE;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.SINGLE_RECOVER_SUPPLIERTYPE;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.SINGLE_HARD_DELETE_SUPPLIERTYPE;
  payload: string;
}

interface SetLoadingAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof SUPPLIERTYPE_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

// Combined action type
export type ACTION_SUPPLIERTYPE =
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
