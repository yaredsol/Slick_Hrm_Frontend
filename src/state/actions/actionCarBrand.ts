import { CARBRAND_ACTION_TYPES } from "../actiontypes";

export interface CARBRAND {
  id: string;
  brandName: string;
  description: string;
  daysUntilHardDelete: number;
}

export interface CARBRAND_STATE {
  entities: Record<string, CARBRAND>;
  trash: Record<string, CARBRAND>;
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
  type: typeof CARBRAND_ACTION_TYPES.FETCH_ALL_CARBRAND;
  payload: CARBRAND[];
}

interface FetchCarBrandTrashCountAction {
  type: typeof CARBRAND_ACTION_TYPES.FETCH_TRASH_CARBRAND_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CARBRAND_ACTION_TYPES.FETCH_TRASH_CARBRAND;
  payload: CARBRAND[];
}

interface FetchCarBrandAction {
  type: typeof CARBRAND_ACTION_TYPES.FETCH_CARBRAND;
  payload: CARBRAND[];
}

interface FetchByIdAction {
  type: typeof CARBRAND_ACTION_TYPES.FETCH_BY_ID_CARBRAND;
  payload: CARBRAND;
}

interface CreateAction {
  type: typeof CARBRAND_ACTION_TYPES.CREATE_CARBRAND;
  payload: CARBRAND;
}

interface UpdateAction {
  type: typeof CARBRAND_ACTION_TYPES.UPDATE_CARBRAND;
  payload: {
    id: string;
    updatedData: Partial<CARBRAND>;
  };
}

interface DeleteAction {
  type: typeof CARBRAND_ACTION_TYPES.DELETE_CARBRAND;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CARBRAND_ACTION_TYPES.MULTIHARD_DELETE_CARBRAND;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CARBRAND_ACTION_TYPES.MULTISOFT_DELETE_CARBRAND;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CARBRAND_ACTION_TYPES.MULTI_RECOVER_CARBRAND;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CARBRAND_ACTION_TYPES.SINGLE_RECOVER_CARBRAND;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CARBRAND_ACTION_TYPES.SINGLE_HARD_DELETE_CARBRAND;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CARBRAND_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CARBRAND_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CARBRAND =
  | FetchAllAction
  | FetchCarBrandTrashCountAction
  | FetchTrashAction
  | FetchCarBrandAction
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
