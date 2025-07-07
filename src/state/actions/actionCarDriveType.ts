import { CARDRIVETYPE_ACTION_TYPES } from "../actiontypes";

export interface CARDRIVETYPE {
  id: string;
  driveTypeName: string;
  daysUntilHardDelete: number;
}

export interface CARDRIVETYPE_STATE {
  entities: Record<string, CARDRIVETYPE>;
  trash: Record<string, CARDRIVETYPE>;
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
  type: typeof CARDRIVETYPE_ACTION_TYPES.FETCH_ALL;
  payload: CARDRIVETYPE[];
}

interface FetchTrashCountAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.FETCH_TRASH_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.FETCH_TRASH;
  payload: CARDRIVETYPE[];
}

interface FetchAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.FETCH;
  payload: CARDRIVETYPE[];
}

interface FetchByIdAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.FETCH_BY_ID;
  payload: CARDRIVETYPE;
}

interface CreateAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.CREATE;
  payload: CARDRIVETYPE;
}

interface UpdateAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.UPDATE;
  payload: {
    id: string;
    updatedData: Partial<CARDRIVETYPE>;
  };
}

interface DeleteAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.DELETE;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.MULTI_HARD_DELETE;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.MULTI_SOFT_DELETE;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.MULTI_RECOVER;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.SINGLE_RECOVER;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.SINGLE_HARD_DELETE;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CARDRIVETYPE_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CARDRIVETYPE =
  | FetchAllAction
  | FetchTrashCountAction
  | FetchTrashAction
  | FetchAction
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
