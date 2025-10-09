import { CAR_ACTION_TYPES } from "../actiontypes";

export interface CAR {
  id: string;
  carName: string;
  carShortName: string;
  CarBodyTypeId: string;
  CarBrandId: string;
  CarColorId: string;
  CarDriveTypeId: string;
  FuelTypeId: string;
  carBodyTypeName?:string;
  brandName?:string;
  colorName?:string;
  driveTypeName?:string;
  fuelTypeName?:string;
  
  engineDescription?: string;
  batteryCapacity?: string;
  batteryFuelRange?: string;
  topSpeed?: string;
  year?: string;
  transmission?: string;
  noOfSeat?: string;
  otherSpec?: string;
  daysUntilHardDelete:number;
}

export interface CAR_STATE {
  entities: Record<string, CAR>;
  trash: Record<string, CAR>;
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
  type: typeof CAR_ACTION_TYPES.FETCH_ALL_CAR;
  payload: CAR[];
}

interface FetchCARTrashCountAction {
  type: typeof CAR_ACTION_TYPES.FETCH_TRASH_CAR_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CAR_ACTION_TYPES.FETCH_TRASH_CARS;
  payload: CAR[];
}

interface FetchCARAction {
  type: typeof CAR_ACTION_TYPES.FETCH_CAR;
  payload: CAR[];
}

interface FetchByIdAction {
  type: typeof CAR_ACTION_TYPES.FETCH_BY_ID_CAR;
  payload: CAR;
}

interface CreateAction {
  type: typeof CAR_ACTION_TYPES.CREATE_CAR;
  payload: CAR;
}

interface UpdateAction {
  type: typeof CAR_ACTION_TYPES.UPDATE_CAR;
  payload: {
    id: string;
    updatedData: Partial<CAR>;
  };
}

interface DeleteAction {
  type: typeof CAR_ACTION_TYPES.DELETE_CAR;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CAR_ACTION_TYPES.MULTIHARD_DELETE_CAR;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CAR_ACTION_TYPES.MULTISOFT_DELETE_CAR;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CAR_ACTION_TYPES.MULTI_RECOVER_CAR;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CAR_ACTION_TYPES.SINGLE_RECOVER_CAR;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CAR_ACTION_TYPES.SINGLE_HARD_DELETE_CAR;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CAR_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CAR_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CAR =
  | FetchAllAction
  | FetchCARTrashCountAction
  | FetchTrashAction
  | FetchCARAction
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