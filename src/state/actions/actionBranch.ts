import { BRANCH_ACTION_TYPES } from "../actiontypes";

export interface BRANCH {
  id: string;
  branchName: string;
  branchAddress: string;
  companyId: string;
  companyName?: string;
  daysUntilHardDelete: number;
}

export interface BRANCH_STATE {
  entities: Record<string, BRANCH>;
  trash: Record<string, BRANCH>;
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
  type: typeof BRANCH_ACTION_TYPES.FETCH_ALL_BRANCH;
  payload: BRANCH[];
}

interface FetchBranchTrashCountAction {
  type: typeof BRANCH_ACTION_TYPES.FETCH_TRASH_BRANCH_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof BRANCH_ACTION_TYPES.FETCH_TRASH_BRANCHES;
  payload: BRANCH[];
}

interface FetchBranchAction {
  type: typeof BRANCH_ACTION_TYPES.FETCH_BRANCH;
  payload: BRANCH[];
}

interface FetchByIdAction {
  type: typeof BRANCH_ACTION_TYPES.FETCH_BY_ID_BRANCH;
  payload: BRANCH;
}

interface CreateAction {
  type: typeof BRANCH_ACTION_TYPES.CREATE_BRANCH;
  payload: BRANCH;
}

interface UpdateAction {
  type: typeof BRANCH_ACTION_TYPES.UPDATE_BRANCH;
  payload: {
    id: string;
    updatedData: Partial<BRANCH>;
  };
}

interface DeleteAction {
  type: typeof BRANCH_ACTION_TYPES.DELETE_BRANCH;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof BRANCH_ACTION_TYPES.MULTIHARD_DELETE_BRANCH;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof BRANCH_ACTION_TYPES.MULTISOFT_DELETE_BRANCH;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof BRANCH_ACTION_TYPES.MULTI_RECOVER_BRANCH;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof BRANCH_ACTION_TYPES.SINGLE_RECOVER_BRANCH;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof BRANCH_ACTION_TYPES.SINGLE_HARD_DELETE_BRANCH;
  payload: string;
}

interface SetLoadingAction {
  type: typeof BRANCH_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof BRANCH_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}
interface FetchByCompanyIdAction {
  type: typeof BRANCH_ACTION_TYPES.FETCH_BRANCH_BY_COMPANY_ID;
  payload: BRANCH[];
}

export type ACTION_BRANCH =
  | FetchAllAction
  | FetchBranchTrashCountAction
  | FetchTrashAction
  | FetchBranchAction
  | FetchByIdAction
  | FetchByCompanyIdAction 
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
