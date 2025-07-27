import { ROLE_ACTION_TYPES } from "../actiontypes";

export interface ROLE {
  id: number;
  roleName: string;
  roleDescription?: string;
  daysUntilHardDelete: number;
}

export interface ROLE_STATE {
  entities: Record<number, ROLE>;
  trash: Record<number, ROLE>;
  activeIds: number[];
  trashIds: number[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
  trashCount: number;
}

// Action interfaces
interface FetchAllAction {
  type: typeof ROLE_ACTION_TYPES.FETCH_ALL_ROLE;
  payload: ROLE[];
}

interface FetchRoleTrashCountAction {
  type: typeof ROLE_ACTION_TYPES.FETCH_TRASH_ROLE_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof ROLE_ACTION_TYPES.FETCH_TRASH_ROLES;
  payload: ROLE[];
}

interface FetchRoleAction {
  type: typeof ROLE_ACTION_TYPES.FETCH_ROLE;
  payload: ROLE[];
}

interface FetchByIdAction {
  type: typeof ROLE_ACTION_TYPES.FETCH_BY_ID_ROLE;
  payload: ROLE;
}

interface CreateAction {
  type: typeof ROLE_ACTION_TYPES.CREATE_ROLE;
  payload: ROLE;
}

interface UpdateAction {
  type: typeof ROLE_ACTION_TYPES.UPDATE_ROLE;
  payload: {
    id: number;
    updatedData: Partial<ROLE>;
  };
}

interface DeleteAction {
  type: typeof ROLE_ACTION_TYPES.DELETE_ROLE;
  payload: number;
}

interface MultiHardDeleteAction {
  type: typeof ROLE_ACTION_TYPES.MULTIHARD_DELETE_ROLE;
  payload: number[];
}

interface MultiSoftDeleteAction {
  type: typeof ROLE_ACTION_TYPES.MULTISOFT_DELETE_ROLE;
  payload: number[];
}

interface MultiRecoverAction {
  type: typeof ROLE_ACTION_TYPES.MULTI_RECOVER_ROLE;
  payload: number[];
}

interface SingleRecoverAction {
  type: typeof ROLE_ACTION_TYPES.SINGLE_RECOVER_ROLE;
  payload: number;
}

interface SingleHardDeleteAction {
  type: typeof ROLE_ACTION_TYPES.SINGLE_HARD_DELETE_ROLE;
  payload: number;
}

interface SetLoadingAction {
  type: typeof ROLE_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof ROLE_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_ROLE =
  | FetchAllAction
  | FetchRoleTrashCountAction
  | FetchTrashAction
  | FetchRoleAction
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