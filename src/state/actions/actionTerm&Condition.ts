import { TERM_AND_CONDITION_ACTION_TYPES } from "../actiontypes";

export interface TERM_AND_CONDITION {
  id: string;
  termName: string;
  description: string;
  createdBy: string;
  daysUntilHardDelete: number;
}

export interface TERM_AND_CONDITION_STATE {
  entities: Record<string, TERM_AND_CONDITION>;
  trash: Record<string, TERM_AND_CONDITION>;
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
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.FETCH_ALL_TERM_AND_CONDITION;
  payload: TERM_AND_CONDITION[];
}

interface FetchTrashCountAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.FETCH_TRASH_TERM_AND_CONDITION_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.FETCH_TRASH_TERM_AND_CONDITIONS;
  payload: TERM_AND_CONDITION[];
}

interface FetchTermAndConditionAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.FETCH_TERM_AND_CONDITION;
  payload: TERM_AND_CONDITION[];
}

interface FetchByIdAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.FETCH_BY_ID_TERM_AND_CONDITION;
  payload: TERM_AND_CONDITION;
}

interface CreateAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.CREATE_TERM_AND_CONDITION;
  payload: TERM_AND_CONDITION;
}

interface UpdateAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.UPDATE_TERM_AND_CONDITION;
  payload: {
    id: string;
    updatedData: Partial<TERM_AND_CONDITION>;
  };
}

interface DeleteAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.DELETE_TERM_AND_CONDITION;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.MULTIHARD_DELETE_TERM_AND_CONDITION;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.MULTISOFT_DELETE_TERM_AND_CONDITION;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.MULTI_RECOVER_TERM_AND_CONDITION;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.SINGLE_RECOVER_TERM_AND_CONDITION;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.SINGLE_HARD_DELETE_TERM_AND_CONDITION;
  payload: string;
}

interface SetLoadingAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_TERM_AND_CONDITION =
  | FetchAllAction
  | FetchTrashCountAction
  | FetchTrashAction
  | FetchTermAndConditionAction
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
