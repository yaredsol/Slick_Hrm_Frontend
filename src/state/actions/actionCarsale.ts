// actions/actionCarsale.ts

import { CARSALE_ACTION_TYPES } from "../actiontypes";

export interface CAR_SALE {
  id: string;
  carId: string;
  carName?:string;
  unitprice: number;
  customerId: string;
   carSalesNumber?: string;
  onBehalfcompanyId: string;
  totalprice: number;
  motorNo:string;
  modelNo: string;
  chassisNo: string;
  soldStatus:boolean;
  totalPayemntCollected?: number;
  totalPayemntUncollected?: number;
  remaningPercentile?: number;
  isCashSales?: boolean;
  rejectionReason?:string;
  approvedstatus:boolean;
  authorizedstatus:boolean;
  daysUntilHardDelete:number;
}

export interface CAR_SALE_STATE {
  entities: Record<string, CAR_SALE>;
  trash: Record<string, CAR_SALE>;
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
  type: typeof CARSALE_ACTION_TYPES.FETCH_ALL_CARSALES;
  payload: CAR_SALE[];
}

interface FetchCarSaleTrashCountAction {
  type: typeof CARSALE_ACTION_TYPES.FETCH_TRASH_CARSALE_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CARSALE_ACTION_TYPES.FETCH_TRASH_CARSALES;
  payload: CAR_SALE[];
}

interface FetchCarSaleAction {
  type: typeof CARSALE_ACTION_TYPES.FETCH_CARSALE;
  payload: CAR_SALE[];
}

interface FetchByIdAction {
  type: typeof CARSALE_ACTION_TYPES.FETCH_BY_ID_CARSALE;
  payload: CAR_SALE;
}

interface CreateAction {
  type: typeof CARSALE_ACTION_TYPES.CREATE_CARSALE;
  payload: CAR_SALE;
}

interface UpdateAction {
  type: typeof CARSALE_ACTION_TYPES.UPDATE_CARSALE;
  payload: {
    id: string;
    updatedData: Partial<CAR_SALE>;
  };
}

interface DeleteAction {
  type: typeof CARSALE_ACTION_TYPES.DELETE_CARSALE;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CARSALE_ACTION_TYPES.MULTIHARD_DELETE_CARSALE;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CARSALE_ACTION_TYPES.MULTISOFT_DELETE_CARSALE;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CARSALE_ACTION_TYPES.MULTI_RECOVER_CARSALE;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CARSALE_ACTION_TYPES.SINGLE_RECOVER_CARSALE;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CARSALE_ACTION_TYPES.SINGLE_HARD_DELETE_CARSALE;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CARSALE_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CARSALE_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CARSALE =
  | FetchAllAction
  | FetchCarSaleTrashCountAction
  | FetchTrashAction
  | FetchCarSaleAction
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