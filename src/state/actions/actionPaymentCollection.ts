import { PAYMENT_COLLECTION_ACTION_TYPES } from "../actiontypes";

export interface PAYMENT_COLLECTION {
  id: string;
  transportPerformaId?: string; // foreign key
  companyId?: string;
  companyAccountId: string; // foreign key
  amount: number;
  settledDate: string;
  carSalesId?: string; // foreign key
  carPerformaId?: string; // foreign key
  note?: string;
  status?: boolean;
  sleepAttachment?: string;
  companyName?: string;
  invoiceNumber?: string;
  carPerformaInvoiceNumber?: string;
  carSaleNumber?: string;
  daysUntilHardDelete: number;
}

export interface PAYMENT_COLLECTION_STATE {
  entities: Record<string, PAYMENT_COLLECTION>;
  trash: Record<string, PAYMENT_COLLECTION>;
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
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.FETCH_ALL_PAYMENT_COLLECTION;
  payload: PAYMENT_COLLECTION[];
}

interface FetchPaymentCollectionTrashCountAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.FETCH_TRASH_PAYMENT_COLLECTION_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.FETCH_TRASH_PAYMENT_COLLECTIONS;
  payload: PAYMENT_COLLECTION[];
}

interface FetchPaymentCollectionAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.FETCH_PAYMENT_COLLECTION;
  payload: PAYMENT_COLLECTION[];
}

interface FetchByIdAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_ID_PAYMENT_COLLECTION;
  payload: PAYMENT_COLLECTION;
}

interface CreateAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.CREATE_PAYMENT_COLLECTION;
  payload: PAYMENT_COLLECTION;
}

interface UpdateAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.UPDATE_PAYMENT_COLLECTION;
  payload: {
    id: string;
    updatedData: Partial<PAYMENT_COLLECTION>;
  };
}

interface DeleteAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.DELETE_PAYMENT_COLLECTION;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.MULTIHARD_DELETE_PAYMENT_COLLECTION;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.MULTISOFT_DELETE_PAYMENT_COLLECTION;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.MULTI_RECOVER_PAYMENT_COLLECTION;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.SINGLE_RECOVER_PAYMENT_COLLECTION;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENT_COLLECTION;
  payload: string;
}

interface FetchByTransportPerformaAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_TRANSPORT_PERFORMA;
  payload: PAYMENT_COLLECTION[];
}

interface FetchByCarSalesAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_CAR_SALES;
  payload: PAYMENT_COLLECTION[];
}

interface FetchByCarPerformaAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_CAR_PERFORMA;
  payload: PAYMENT_COLLECTION[];
}

interface SetLoadingAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}


export type ACTION_PAYMENT_COLLECTION =
  | FetchAllAction
  | FetchPaymentCollectionTrashCountAction
  | FetchTrashAction
  | FetchPaymentCollectionAction
  | FetchByTransportPerformaAction   
  | FetchByCarSalesAction             
  | FetchByCarPerformaAction          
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