import { COMPANY_ACTION_TYPES } from "../actiontypes";

export interface COMPANY {
  id: string;
  name: string;
  address: string;
  website: string;
  email:string;
  mobileNo?:string;
  officePhone?:string;
  tinNo:string;
  businessGroupId:string;
  businessGroupName?: string; // Add this
  logo?: string;
  daysUntilHardDelete: number;
}

export interface COMPANY_STATE {
  entities: Record<string, COMPANY>;
  trash: Record<string, COMPANY>;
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
  type: typeof COMPANY_ACTION_TYPES.FETCH_ALL_COMPANY;
  payload: COMPANY[];
}

interface FetchCompanyTrashCountAction {
  type: typeof COMPANY_ACTION_TYPES.FETCH_TRASH_COMPANY_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof COMPANY_ACTION_TYPES.FETCH_TRASH_COMPANY;
  payload: COMPANY[];
}

interface FetchCompanyAction {
  type: typeof COMPANY_ACTION_TYPES.FETCH_COMPANY;
  payload: COMPANY[];
}

interface FetchByIdAction {
  type: typeof COMPANY_ACTION_TYPES.FETCH_BY_ID_COMPANY;
  payload: COMPANY;
}

interface CreateAction {
  type: typeof COMPANY_ACTION_TYPES.CREATE_COMPANY;
  payload: COMPANY;
}

interface UpdateAction {
  type: typeof COMPANY_ACTION_TYPES.UPDATE_COMPANY;
  payload: {
    id: string;
    updatedData: Partial<COMPANY>;
  };
}

interface DeleteAction {
  type: typeof COMPANY_ACTION_TYPES.DELETE_COMPANY;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof COMPANY_ACTION_TYPES.MULTIHARD_DELETE_COMPANY;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof COMPANY_ACTION_TYPES.MULTISOFT_DELETE_COMPANY;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof COMPANY_ACTION_TYPES.MULTI_RECOVER_COMPANY;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof COMPANY_ACTION_TYPES.SINGLE_RECOVER_COMPANY;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof COMPANY_ACTION_TYPES.SINGLE_HARD_DELETE_COMPANY;
  payload: string;
}

interface SetLoadingAction {
  type: typeof COMPANY_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof COMPANY_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_COMPANY =
  | FetchAllAction
  | FetchCompanyTrashCountAction
  | FetchTrashAction
  | FetchCompanyAction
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
