import { TRANSPORT_PERFORMA_ACTION_TYPES } from "../actiontypes";

export interface TRANSPORT_PERFORMA {
  id: string;
  customerId: string;
  pickupAddress: string;
  deliveryAddress: string;
  requestedPickupDate: string;
  deliveryDeadline: string;
  paymentDue: string;
  invoiceNumber: string;
  status: string;
  authorizedBy: string;
  approvedBy: string;
  checkedBy: string;
  daysUntilHardDelete: number;
}

export interface TRANSPORT_PERFORMA_STATE {
  entities: Record<string, TRANSPORT_PERFORMA>;
  trash: Record<string, TRANSPORT_PERFORMA>;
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
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_ALL_TRANSPORT_PERFORMA;
  payload: TRANSPORT_PERFORMA[];
}

interface FetchTrashCountAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_TRASH_TRANSPORT_PERFORMA_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_TRASH_TRANSPORT_PERFORMAS;
  payload: TRANSPORT_PERFORMA[];
}

interface FetchTransportPerformaAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_TRANSPORT_PERFORMA;
  payload: TRANSPORT_PERFORMA[];
}

interface FetchByIdAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_BY_ID_TRANSPORT_PERFORMA;
  payload: TRANSPORT_PERFORMA;
}

interface CreateAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.CREATE_TRANSPORT_PERFORMA;
  payload: TRANSPORT_PERFORMA;
}

interface UpdateAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.UPDATE_TRANSPORT_PERFORMA;
  payload: {
    id: string;
    updatedData: Partial<TRANSPORT_PERFORMA>;
  };
}

interface DeleteAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.DELETE_TRANSPORT_PERFORMA;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.MULTIHARD_DELETE_TRANSPORT_PERFORMA;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.MULTISOFT_DELETE_TRANSPORT_PERFORMA;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.MULTI_RECOVER_TRANSPORT_PERFORMA;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.SINGLE_RECOVER_TRANSPORT_PERFORMA;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.SINGLE_HARD_DELETE_TRANSPORT_PERFORMA;
  payload: string;
}

interface SetLoadingAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_TRANSPORT_PERFORMA =
  | FetchAllAction
  | FetchTrashCountAction
  | FetchTrashAction
  | FetchTransportPerformaAction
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