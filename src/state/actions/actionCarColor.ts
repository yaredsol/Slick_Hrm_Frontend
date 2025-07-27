import { CARCOLOR_ACTION_TYPES } from "../actiontypes";

export interface CARCOLOR {
  id: string;
  colorName: string;
  colorCode?: string;
  daysUntilHardDelete: number;
}

export interface CARCOLOR_STATE {
  entities: Record<string, CARCOLOR>;
  trash: Record<string, CARCOLOR>;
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
  type: typeof CARCOLOR_ACTION_TYPES.FETCH_ALL_CARCOLOR;
  payload: CARCOLOR[];
}

interface FetchCarColorTrashCountAction {
  type: typeof CARCOLOR_ACTION_TYPES.FETCH_TRASH_CARCOLOR_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CARCOLOR_ACTION_TYPES.FETCH_TRASH_CARCOLOR;
  payload: CARCOLOR[];
}

interface FetchCarColorAction {
  type: typeof CARCOLOR_ACTION_TYPES.FETCH_CARCOLOR;
  payload: CARCOLOR[];
}

interface FetchByIdAction {
  type: typeof CARCOLOR_ACTION_TYPES.FETCH_BY_ID_CARCOLOR;
  payload: CARCOLOR;
}

interface CreateAction {
  type: typeof CARCOLOR_ACTION_TYPES.CREATE_CARCOLOR;
  payload: CARCOLOR;
}

interface UpdateAction {
  type: typeof CARCOLOR_ACTION_TYPES.UPDATE_CARCOLOR;
  payload: {
    id: string;
    updatedData: Partial<CARCOLOR>;
  };
}

interface DeleteAction {
  type: typeof CARCOLOR_ACTION_TYPES.DELETE_CARCOLOR;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CARCOLOR_ACTION_TYPES.MULTIHARD_DELETE_CARCOLOR;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CARCOLOR_ACTION_TYPES.MULTISOFT_DELETE_CARCOLOR;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CARCOLOR_ACTION_TYPES.MULTI_RECOVER_CARCOLOR;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CARCOLOR_ACTION_TYPES.SINGLE_RECOVER_CARCOLOR;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CARCOLOR_ACTION_TYPES.SINGLE_HARD_DELETE_CARCOLOR;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CARCOLOR_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CARCOLOR_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CARCOLOR =
  | FetchAllAction
  | FetchCarColorTrashCountAction
  | FetchTrashAction
  | FetchCarColorAction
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
