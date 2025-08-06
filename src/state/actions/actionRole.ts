import { ROLE_ACTION_TYPES } from "../actiontypes";

export interface ROLE {
  id: string;
  roleName: string;
  roleDescription?: string;
  permissionIds:string[];
  permissions?: {
    id: string;
    permissionTitle: string;
    roleId: string;
    permissionId: string;
  }[];
  daysUntilHardDelete: number;
}

export interface ROLE_STATE {
  entities: Record<string, ROLE>;
  trash: Record<string, ROLE>;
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
    id: string;
    updatedData: Partial<ROLE>;
  };
}

interface DeleteAction {
  type: typeof ROLE_ACTION_TYPES.DELETE_ROLE;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof ROLE_ACTION_TYPES.MULTIHARD_DELETE_ROLE;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof ROLE_ACTION_TYPES.MULTISOFT_DELETE_ROLE;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof ROLE_ACTION_TYPES.MULTI_RECOVER_ROLE;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof ROLE_ACTION_TYPES.SINGLE_RECOVER_ROLE;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof ROLE_ACTION_TYPES.SINGLE_HARD_DELETE_ROLE;
  payload: string;
}

interface SetLoadingAction {
  type: typeof ROLE_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof ROLE_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}
interface AddRolePermissionsAction {
  type: typeof ROLE_ACTION_TYPES.ADD_ROLE_PERMISSIONS;
  payload: {
    roleId: string;
    permissionIds: string[];
  };
}
interface RemoveRolePermissionAction {
  type: typeof ROLE_ACTION_TYPES.REMOVE_ROLE_PERMISSION;
  payload: {
    roleId: string;
    permissionId: string;
  };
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
  | SetErrorAction
  | AddRolePermissionsAction
  | RemoveRolePermissionAction;