import { CARRIER_ACTION_TYPES } from "../actiontypes";

// 1. Define the CARRIER interface
export interface CARRIER {
  id: string;
  plateNumber: string;
  driver: string;
  companyId: string;
  companyName?: string; // Optional, likely to be joined from the company table
  capacity: number;
  description?: string; // Optional field
  daysUntilHardDelete: number; // Keeping this if you have a soft-delete system
}

// 2. Define the state shape for the Carrier slice
export interface CARRIER_STATE {
  entities: Record<string, CARRIER>;
  trash: Record<string, CARRIER>;
  activeIds: string[];
  trashIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
  trashCount: number;
}

// 3. Define all the Action interfaces
interface FetchAllAction {
  type: typeof CARRIER_ACTION_TYPES.FETCH_ALL_CARRIER;
  payload: CARRIER[];
}

interface FetchCarrierTrashCountAction {
  type: typeof CARRIER_ACTION_TYPES.FETCH_TRASH_CARRIER_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CARRIER_ACTION_TYPES.FETCH_TRASH_CARRIERS;
  payload: CARRIER[];
}

interface FetchCarrierAction {
  type: typeof CARRIER_ACTION_TYPES.FETCH_CARRIER;
  payload: CARRIER[];
}

interface FetchByIdAction {
  type: typeof CARRIER_ACTION_TYPES.FETCH_BY_ID_CARRIER;
  payload: CARRIER;
}

interface CreateAction {
  type: typeof CARRIER_ACTION_TYPES.CREATE_CARRIER;
  payload: CARRIER;
}

interface UpdateAction {
  type: typeof CARRIER_ACTION_TYPES.UPDATE_CARRIER;
  payload: {
    id: string;
    updatedData: Partial<CARRIER>;
  };
}

interface DeleteAction {
  type: typeof CARRIER_ACTION_TYPES.DELETE_CARRIER;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CARRIER_ACTION_TYPES.MULTIHARD_DELETE_CARRIER;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CARRIER_ACTION_TYPES.MULTISOFT_DELETE_CARRIER;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CARRIER_ACTION_TYPES.MULTI_RECOVER_CARRIER;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CARRIER_ACTION_TYPES.SINGLE_RECOVER_CARRIER;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CARRIER_ACTION_TYPES.SINGLE_HARD_DELETE_CARRIER;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CARRIER_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CARRIER_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

// 4. Export a union type of all possible actions for the Carrier reducer
export type ACTION_CARRIER =
  | FetchAllAction
  | FetchCarrierTrashCountAction
  | FetchTrashAction
  | FetchCarrierAction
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