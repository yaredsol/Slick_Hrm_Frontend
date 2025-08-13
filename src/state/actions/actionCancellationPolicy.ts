import { CANCELLATION_POLICY_ACTION_TYPES } from "../actiontypes";

export interface CANCELLATION_POLICY {
  id: string;
  cancilationPolicyDescription: string;
  daysUntilHardDelete: number;
}

export interface CANCELLATION_POLICY_STATE {
  entities: Record<string, CANCELLATION_POLICY>;
  trash: Record<string, CANCELLATION_POLICY>;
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
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.FETCH_ALL_CANCELLATION_POLICIES;
  payload: CANCELLATION_POLICY[];
}

interface FetchCancellationPolicyTrashCountAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATION_POLICY_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATION_POLICIES;
  payload: CANCELLATION_POLICY[];
}

interface FetchCancellationPolicyAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.FETCH_CANCELLATION_POLICY;
  payload: CANCELLATION_POLICY[];
}

interface FetchByIdAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.FETCH_BY_ID_CANCELLATION_POLICY;
  payload: CANCELLATION_POLICY;
}

interface CreateAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.CREATE_CANCELLATION_POLICY;
  payload: CANCELLATION_POLICY;
}

interface UpdateAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.UPDATE_CANCELLATION_POLICY;
  payload: {
    id: string;
    updatedData: Partial<CANCELLATION_POLICY>;
  };
}

interface DeleteAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.DELETE_CANCELLATION_POLICY;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.MULTIHARD_DELETE_CANCELLATION_POLICIES;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.MULTISOFT_DELETE_CANCELLATION_POLICIES;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.MULTI_RECOVER_CANCELLATION_POLICIES;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.SINGLE_RECOVER_CANCELLATION_POLICY;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.SINGLE_HARD_DELETE_CANCELLATION_POLICY;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CANCELLATION_POLICY =
  | FetchAllAction
  | FetchCancellationPolicyTrashCountAction
  | FetchTrashAction
  | FetchCancellationPolicyAction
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