import { CANCELLATIONPOLICY_ACTION_TYPES } from "../actiontypes";

export interface CANCELLATIONPOLICY {
  id: string;
  policyName: string;
  policyDescription: string;
  penaltyPercentage: number;
  daysBeforeCancellationAllowed: number;
  daysUntilHardDelete: number;
}


export interface CANCELLATIONPOLICY_STATE {
  entities: Record<string, CANCELLATIONPOLICY>;
  trash: Record<string, CANCELLATIONPOLICY>;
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
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.FETCH_ALL_CANCELLATIONPOLICY;
  payload: CANCELLATIONPOLICY[];
}

interface FetchCancellationPolicyTrashCountAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATIONPOLICY_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATIONPOLICY;
  payload: CANCELLATIONPOLICY[];
}

interface FetchCancellationPolicyAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.FETCH_CANCELLATIONPOLICY;
  payload: CANCELLATIONPOLICY[];
}

interface FetchByIdAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.FETCH_BY_ID_CANCELLATIONPOLICY;
  payload: CANCELLATIONPOLICY;
}

interface CreateAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.CREATE_CANCELLATIONPOLICY;
  payload: CANCELLATIONPOLICY;
}

interface UpdateAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.UPDATE_CANCELLATIONPOLICY;
  payload: {
    id: string;
    updatedData: Partial<CANCELLATIONPOLICY>;
  };
}

interface DeleteAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.DELETE_CANCELLATIONPOLICY;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.MULTIHARD_DELETE_CANCELLATIONPOLICY;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.MULTISOFT_DELETE_CANCELLATIONPOLICY;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.MULTI_RECOVER_CANCELLATIONPOLICY;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.SINGLE_RECOVER_CANCELLATIONPOLICY;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.SINGLE_HARD_DELETE_CANCELLATIONPOLICY;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CANCELLATIONPOLICY =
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
