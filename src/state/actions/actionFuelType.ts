import { FUELTYPE_ACTION_TYPES } from "../actiontypes";

export interface FUELTYPE {
  id: string;
  name: string;
  daysUntilHardDelete:number;
}

export interface FUELTYPE_STATE {
  entities: Record<string, FUELTYPE>;
  trash: Record<string, FUELTYPE>;
  activeIds: string[];
  trashIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
  trashCount: number,
}

// Action interfaces
interface FetchAllAction {
  type: typeof FUELTYPE_ACTION_TYPES.FETCH_ALL_FUELTYPE;
  payload: FUELTYPE[];
}

interface FetchFuelTypeTrashCountAction {
  type: typeof FUELTYPE_ACTION_TYPES.FETCH_TRASH_FUELTYPE_COUNT;
  payload: number;
}
interface FetchTrashAction {
  type: typeof FUELTYPE_ACTION_TYPES.FETCH_TRASH_FUELTYPE;
  payload: FUELTYPE[];
}

interface FetchFuelTypeAction {
  type: typeof FUELTYPE_ACTION_TYPES.FETCH_FUELTYPE;
  payload: FUELTYPE[];
}

interface FetchByIdAction {
  type: typeof FUELTYPE_ACTION_TYPES.FETCH_BY_ID_FUELTYPE;
  payload: FUELTYPE;
}

interface CreateAction {
  type: typeof FUELTYPE_ACTION_TYPES.CREATE_FUELTYPE;
  payload: FUELTYPE;
}

interface UpdateAction {
  type: typeof FUELTYPE_ACTION_TYPES.UPDATE_FUELTYPE;
  payload: {
    id: string;
    updatedData: Partial<FUELTYPE>;
  };
}

interface DeleteAction {
  type: typeof FUELTYPE_ACTION_TYPES.DELETE_FUELTYPE;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof FUELTYPE_ACTION_TYPES.MULTIHARD_DELETE_FUELTYPE;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof FUELTYPE_ACTION_TYPES.MULTISOFT_DELETE_FUELTYPE;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof FUELTYPE_ACTION_TYPES.MULTI_RECOVER_FUELTYPE;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof FUELTYPE_ACTION_TYPES.SINGLE_RECOVER_FUELTYPE;
  payload: string;
}
interface SingleHardDeleteAction {
  type: typeof FUELTYPE_ACTION_TYPES.SINGLE_HARD_DELETE_FUELTYPE;
  payload: string;
}

interface SetLoadingAction {
  type: typeof FUELTYPE_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof FUELTYPE_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_FUELTYPE =
  | FetchAllAction
  | FetchFuelTypeTrashCountAction
  | FetchTrashAction
  | FetchFuelTypeAction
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