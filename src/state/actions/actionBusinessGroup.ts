import { BUSINESSGROUP_ACTION_TYPES } from "../actiontypes";

export interface BUSINESSGROUP {
  id: string;
  businessGroupName: string;
  businessGroupDescription: string;
  companies:[];
  daysUntilHardDelete: number;
}

export interface BUSINESSGROUP_STATE {
  entities: Record<string, BUSINESSGROUP>;
  trash: Record<string, BUSINESSGROUP>;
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
  type: typeof BUSINESSGROUP_ACTION_TYPES.FETCH_ALL_BUSINESSGROUP;
  payload: BUSINESSGROUP[];
}

interface FetchBusinessGroupTrashCountAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.FETCH_TRASH_BUSINESSGROUP_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.FETCH_TRASH_BUSINESSGROUPS;
  payload: BUSINESSGROUP[];
}

interface FetchBusinessGroupAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.FETCH_BUSINESSGROUP;
  payload: BUSINESSGROUP[];
}

interface FetchByIdAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.FETCH_BY_ID_BUSINESSGROUP;
  payload: BUSINESSGROUP;
}

interface CreateAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.CREATE_BUSINESSGROUP;
  payload: BUSINESSGROUP;
}

interface UpdateAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.UPDATE_BUSINESSGROUP;
  payload: {
    id: string;
    updatedData: Partial<BUSINESSGROUP>;
  };
}

interface DeleteAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.DELETE_BUSINESSGROUP;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.MULTIHARD_DELETE_BUSINESSGROUP;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.MULTISOFT_DELETE_BUSINESSGROUP;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.MULTI_RECOVER_BUSINESSGROUP;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.SINGLE_RECOVER_BUSINESSGROUP;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.SINGLE_HARD_DELETE_BUSINESSGROUP;
  payload: string;
}

interface SetLoadingAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof BUSINESSGROUP_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_BUSINESSGROUP =
  | FetchAllAction
  | FetchBusinessGroupTrashCountAction
  | FetchTrashAction
  | FetchBusinessGroupAction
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