import { CAMPUS_ACTION_TYPES } from "../actiontypes";

export interface CAMPUS {
  id: string;
  campusName: string;
  description: string;
  campusCode: string;
  daysUntilHardDelete:number;
}

export interface CAMPUS_STATE {
  entities: Record<string, CAMPUS>;
  trash: Record<string, CAMPUS>;
  activeIds: string[];
  trashIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
  trashCount: number,
}

// Action interfaces
interface FetchAllAction {
  type: typeof CAMPUS_ACTION_TYPES.FETCH_ALL_CAMPUS;
  payload: CAMPUS[];
}

interface FetchCampusTrashCountAction {
  type: typeof CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUS_COUNT;
  payload: number;
}
interface FetchTrashAction {
  type: typeof CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUSES;
  payload: CAMPUS[];
}

interface FetchCampusAction {
  type: typeof CAMPUS_ACTION_TYPES.FETCH_CAMPUS;
  payload: CAMPUS[];
}

interface FetchByIdAction {
  type: typeof CAMPUS_ACTION_TYPES.FETCH_BY_ID_CAMPUS;
  payload: CAMPUS;
}

interface CreateAction {
  type: typeof CAMPUS_ACTION_TYPES.CREATE_CAMPUS;
  payload: CAMPUS;
}

interface UpdateAction {
  type: typeof CAMPUS_ACTION_TYPES.UPDATE_CAMPUS;
  payload: {
    id: string;
    updatedData: Partial<CAMPUS>;
  };
}

interface DeleteAction {
  type: typeof CAMPUS_ACTION_TYPES.DELETE_CAMPUS;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CAMPUS_ACTION_TYPES.MULTIHARD_DELETE_CAMPUS;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CAMPUS_ACTION_TYPES.MULTISOFT_DELETE_CAMPUS;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CAMPUS_ACTION_TYPES.MULTI_RECOVER_CAMPUS;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CAMPUS_ACTION_TYPES.SINGLE_RECOVER_CAMPUS;
  payload: string;
}
interface SingleHardDeleteAction {
  type: typeof CAMPUS_ACTION_TYPES.SINGLE_HARD_DELETE_CAMPUS;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CAMPUS_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CAMPUS_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CAMPUS =
  | FetchAllAction
  | FetchCampusTrashCountAction
  | FetchTrashAction
  | FetchCampusAction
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