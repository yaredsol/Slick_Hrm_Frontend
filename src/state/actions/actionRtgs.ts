import { RTGS_ACTION_TYPES } from "../actiontypes";

export interface RTGS {
  id: string;
  fromCompanyAccountId: string;
  fromCompanyAccountName?: string;
  toCompanyAccountName?: string;
  toCompanyAccountId: string;
  rtgsNumber?:string;
  amount: number;
  status?:boolean;
  sleepAttachment?:string;
  rejectionReason?: string;
  daysUntilHardDelete?: number;
}

export interface RTGS_STATE {
  entities: Record<string, RTGS>;
  trash: Record<string, RTGS>;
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
  type: typeof RTGS_ACTION_TYPES.FETCH_ALL_RTGS;
  payload: RTGS[];
}

interface FetchRTGSTrashCountAction {
  type: typeof RTGS_ACTION_TYPES.FETCH_TRASH_RTGS_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof RTGS_ACTION_TYPES.FETCH_TRASH_RTGS;
  payload: RTGS[];
}

interface FetchRTGSAction {
  type: typeof RTGS_ACTION_TYPES.FETCH_RTGS;
  payload: RTGS[];
}

interface FetchByIdAction {
  type: typeof RTGS_ACTION_TYPES.FETCH_BY_ID_RTGS;
  payload: RTGS;
}

interface CreateAction {
  type: typeof RTGS_ACTION_TYPES.CREATE_RTGS;
  payload: RTGS;
}

interface UpdateAction {
  type: typeof RTGS_ACTION_TYPES.UPDATE_RTGS;
  payload: {
    id: string;
    updatedData: Partial<RTGS>;
  };
}

interface DeleteAction {
  type: typeof RTGS_ACTION_TYPES.DELETE_RTGS;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof RTGS_ACTION_TYPES.MULTIHARD_DELETE_RTGS;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof RTGS_ACTION_TYPES.MULTISOFT_DELETE_RTGS;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof RTGS_ACTION_TYPES.MULTI_RECOVER_RTGS;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof RTGS_ACTION_TYPES.SINGLE_RECOVER_RTGS;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof RTGS_ACTION_TYPES.SINGLE_HARD_DELETE_RTGS;
  payload: string;
}

interface SetLoadingAction {
  type: typeof RTGS_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof RTGS_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_RTGS =
  | FetchAllAction
  | FetchRTGSTrashCountAction
  | FetchTrashAction
  | FetchRTGSAction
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