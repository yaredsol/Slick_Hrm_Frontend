import { CARBODYTYPE_ACTION_TYPES } from "../actiontypes";

export interface CARBODYTYPE {
  id: string;
  carBodyTypeName: string;
  daysUntilHardDelete: number;
}

export interface CARBODYTYPE_STATE {
  entities: Record<string, CARBODYTYPE>;
  trash: Record<string, CARBODYTYPE>;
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
  type: typeof CARBODYTYPE_ACTION_TYPES.FETCH_ALL_CARBODYTYPE;
  payload: CARBODYTYPE[];
}

interface FetchCarBodyTypeTrashCountAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.FETCH_TRASH_CARBODYTYPE_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.FETCH_TRASH_CARBODYTYPES;
  payload: CARBODYTYPE[];
}

interface FetchCarBodyTypeAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.FETCH_CARBODYTYPE;
  payload: CARBODYTYPE[];
}

interface FetchByIdAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.FETCH_BY_ID_CARBODYTYPE;
  payload: CARBODYTYPE;
}

interface CreateAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.CREATE_CARBODYTYPE;
  payload: CARBODYTYPE;
}

interface UpdateAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.UPDATE_CARBODYTYPE;
  payload: {
    id: string;
    updatedData: Partial<CARBODYTYPE>;
  };
}

interface DeleteAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.DELETE_CARBODYTYPE;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.MULTIHARD_DELETE_CARBODYTYPE;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.MULTISOFT_DELETE_CARBODYTYPE;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.MULTI_RECOVER_CARBODYTYPE;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.SINGLE_RECOVER_CARBODYTYPE;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.SINGLE_HARD_DELETE_CARBODYTYPE;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CARBODYTYPE_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CARBODYTYPE =
  | FetchAllAction
  | FetchCarBodyTypeTrashCountAction
  | FetchTrashAction
  | FetchCarBodyTypeAction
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
