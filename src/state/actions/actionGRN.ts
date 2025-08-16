import { GRN_ACTION_TYPES } from "../actiontypes";

export interface GRN {
  id: string;
  companyId: string;
  carId: string;
  motorNo: string;
  chancyNo: string;
  modelNo: string;
  approvedBy: string;
  daysUntilHardDelete?: number;
}

export interface GRN_STATE {
  entities: Record<string, GRN>;
  trash: Record<string, GRN>;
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
  type: typeof GRN_ACTION_TYPES.FETCH_ALL_GRN;
  payload: GRN[];
}

interface FetchGRNTrashCountAction {
  type: typeof GRN_ACTION_TYPES.FETCH_TRASH_GRN_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof GRN_ACTION_TYPES.FETCH_TRASH_GRNS;
  payload: GRN[];
}

interface FetchGRNAction {
  type: typeof GRN_ACTION_TYPES.FETCH_GRN;
  payload: GRN[];
}

interface FetchByIdAction {
  type: typeof GRN_ACTION_TYPES.FETCH_BY_ID_GRN;
  payload: GRN;
}

interface CreateAction {
  type: typeof GRN_ACTION_TYPES.CREATE_GRN;
  payload: GRN;
}

interface UpdateAction {
  type: typeof GRN_ACTION_TYPES.UPDATE_GRN;
  payload: {
    id: string;
    updatedData: Partial<GRN>;
  };
}

interface DeleteAction {
  type: typeof GRN_ACTION_TYPES.DELETE_GRN;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof GRN_ACTION_TYPES.MULTIHARD_DELETE_GRN;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof GRN_ACTION_TYPES.MULTISOFT_DELETE_GRN;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof GRN_ACTION_TYPES.MULTI_RECOVER_GRN;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof GRN_ACTION_TYPES.SINGLE_RECOVER_GRN;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof GRN_ACTION_TYPES.SINGLE_HARD_DELETE_GRN;
  payload: string;
}

interface SetLoadingAction {
  type: typeof GRN_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof GRN_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_GRN =
  | FetchAllAction
  | FetchGRNTrashCountAction
  | FetchTrashAction
  | FetchGRNAction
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