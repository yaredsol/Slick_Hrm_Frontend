import { PERMISSION_ACTION_TYPES } from "../actiontypes";

export interface PERMISSION {
   id: string;
  permissionName: string;
  permissionAddress: string;
  permissioncompanyName: string;
  daysUntilHardDelete: number;
}

export interface PERMISSION_STATE {
  entities: Record<string, PERMISSION>;
  activeIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
}

// Action interfaces

interface FetchAllAction {
  type: typeof PERMISSION_ACTION_TYPES.FETCH_ALL_PERMISSION;
  payload: PERMISSION[];
}

interface FetchPermissionAction {
  type: typeof PERMISSION_ACTION_TYPES.FETCH_PERMISSION;
  payload: PERMISSION[];
}

interface FetchByIdAction {
  type: typeof PERMISSION_ACTION_TYPES.FETCH_BY_ID_PERMISSION;
  payload: PERMISSION;
}

interface CreateAction {
  type: typeof PERMISSION_ACTION_TYPES.CREATE_PERMISSION;
  payload: PERMISSION;
}

interface SetLoadingAction {
  type: typeof PERMISSION_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof PERMISSION_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_PERMISSION =
  | FetchAllAction
  | FetchPermissionAction
  | FetchByIdAction
  | CreateAction
  | SetLoadingAction
  | SetErrorAction;