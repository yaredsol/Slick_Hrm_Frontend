import { ROLE_PERMISSION_ACTION_TYPES } from "../actiontypes";

export interface ROLE_PERMISSION {
  id: string;
  roleId: string;
  permissionId: string;
  permissionName: string;
  roleName: string;
  isActive: boolean;
  daysUntilHardDelete: number;
  // Add other role permission specific properties as needed
}

export interface ROLE_PERMISSION_STATE {
  entities: Record<string, ROLE_PERMISSION>;
  trash: Record<string, ROLE_PERMISSION>;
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
  type: typeof ROLE_PERMISSION_ACTION_TYPES.FETCH_ALL_ROLE_PERMISSION;
  payload: ROLE_PERMISSION[];
}

interface FetchRolePermissionTrashCountAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.FETCH_TRASH_ROLE_PERMISSION_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.FETCH_TRASH_ROLE_PERMISSIONS;
  payload: ROLE_PERMISSION[];
}

interface FetchRolePermissionAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.FETCH_ROLE_PERMISSION;
  payload: ROLE_PERMISSION[];
}

interface FetchByIdAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.FETCH_BY_ID_ROLE_PERMISSION;
  payload: ROLE_PERMISSION;
}

interface CreateAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.CREATE_ROLE_PERMISSION;
  payload: ROLE_PERMISSION;
}

interface UpdateAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.UPDATE_ROLE_PERMISSION;
  payload: {
    id: string;
    updatedData: Partial<ROLE_PERMISSION>;
  };
}

interface DeleteAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.DELETE_ROLE_PERMISSION;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.MULTIHARD_DELETE_ROLE_PERMISSION;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.MULTISOFT_DELETE_ROLE_PERMISSION;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.MULTI_RECOVER_ROLE_PERMISSION;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.SINGLE_RECOVER_ROLE_PERMISSION;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.SINGLE_HARD_DELETE_ROLE_PERMISSION;
  payload: string;
}

interface SetLoadingAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof ROLE_PERMISSION_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_ROLE_PERMISSION =
  | FetchAllAction
  | FetchRolePermissionTrashCountAction
  | FetchTrashAction
  | FetchRolePermissionAction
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