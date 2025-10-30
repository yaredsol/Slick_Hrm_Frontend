import { CARPERFORMA_ACTION_TYPES } from "../actiontypes";

export interface CarItem {
  carId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface CARPERFORMA {
  id: string;
  customerId?: string;
  onBehalfCompanyId: string;
  toCompanyId?: string;
  invoiceNumber?: string;
  customerName?: string,
  toCompanyName?: string,
  onBehalfCompanyName?: string,
  status?: string;
  authorizedStatus?: boolean;
  approvedStatus?: boolean;
  isCashSales?:boolean;
  checkedStatus?: boolean;
  authorizedBy?: string;
  approvedBy?: string;
  checkedBy?: string;
  totalPayemntCollected?: number;
  totalPayemntUncollected?: number;
  remaningPercentile?: number;
  daysUntilHardDelete: number;
  cancellationPolicyIds?: string[];
  companyAccountIds?: string[];
  paymentMethodIds?: string[];
  specialInstructionIds?: string[];
  termAndConditionIds?: string[];
  carItems: CarItem[];
  rejectionReason?: string;
  approvalDocument?: File | string;
}

export interface CARPERFORMA_STATE {
  entities: Record<string, CARPERFORMA>;
  trash: Record<string, CARPERFORMA>;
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
  type: typeof CARPERFORMA_ACTION_TYPES.FETCH_ALL_CARPERFORMA;
  payload: CARPERFORMA[];
}

interface FetchTrashCountAction {
  type: typeof CARPERFORMA_ACTION_TYPES.FETCH_TRASH_CARPERFORMA_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof CARPERFORMA_ACTION_TYPES.FETCH_TRASH_CARPERFORMAS;
  payload: CARPERFORMA[];
}

interface FetchCarPerformaAction {
  type: typeof CARPERFORMA_ACTION_TYPES.FETCH_CARPERFORMA;
  payload: CARPERFORMA[];
}

interface FetchByIdAction {
  type: typeof CARPERFORMA_ACTION_TYPES.FETCH_BY_ID_CARPERFORMA;
  payload: CARPERFORMA;
}

interface CreateAction {
  type: typeof CARPERFORMA_ACTION_TYPES.CREATE_CARPERFORMA;
  payload: CARPERFORMA;
}

interface UpdateAction {
  type: typeof CARPERFORMA_ACTION_TYPES.UPDATE_CARPERFORMA;
  payload: {
    id: string;
    updatedData: Partial<CARPERFORMA>;
  };
}

interface DeleteAction {
  type: typeof CARPERFORMA_ACTION_TYPES.DELETE_CARPERFORMA;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof CARPERFORMA_ACTION_TYPES.MULTIHARD_DELETE_CARPERFORMA;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof CARPERFORMA_ACTION_TYPES.MULTISOFT_DELETE_CARPERFORMA;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof CARPERFORMA_ACTION_TYPES.MULTI_RECOVER_CARPERFORMA;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof CARPERFORMA_ACTION_TYPES.SINGLE_RECOVER_CARPERFORMA;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof CARPERFORMA_ACTION_TYPES.SINGLE_HARD_DELETE_CARPERFORMA;
  payload: string;
}

interface SetLoadingAction {
  type: typeof CARPERFORMA_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CARPERFORMA_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CARPERFORMA =
  | FetchAllAction
  | FetchTrashCountAction
  | FetchTrashAction
  | FetchCarPerformaAction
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