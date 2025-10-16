import { EMPLOYEE_ACTION_TYPES } from "../actiontypes";

export interface EMPLOYEE {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string; 
  userName: string;
  dateofBirth: string;
  position: string;
  companyId: string;
  branchId?:string;
  companyName?: string;
  branchName?: string;
  roleName?:string;
  roleId:string;
  employementIdNumber: string;
  tinNumber: string;
  daysUntilHardDelete: number;
  isActive?:boolean;
}
export interface EMPLOYEE_STATE {
  entities: Record<string, EMPLOYEE>;
  trash: Record<string, EMPLOYEE>;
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
  type: typeof EMPLOYEE_ACTION_TYPES.FETCH_ALL_EMPLOYEE;
  payload: EMPLOYEE[];
}

interface FetchEmployeeTrashCountAction {
  type: typeof EMPLOYEE_ACTION_TYPES.FETCH_TRASH_EMPLOYEE_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof EMPLOYEE_ACTION_TYPES.FETCH_TRASH_EMPLOYEES;
  payload: EMPLOYEE[];
}

interface FetchEmployeeAction {
  type: typeof EMPLOYEE_ACTION_TYPES.FETCH_EMPLOYEE;
  payload: EMPLOYEE[];
}

interface FetchByIdAction {
  type: typeof EMPLOYEE_ACTION_TYPES.FETCH_BY_ID_EMPLOYEE;
  payload: EMPLOYEE;
}

interface CreateAction {
  type: typeof EMPLOYEE_ACTION_TYPES.CREATE_EMPLOYEE;
  payload: EMPLOYEE;
}

interface UpdateAction {
  type: typeof EMPLOYEE_ACTION_TYPES.UPDATE_EMPLOYEE;
  payload: {
    id: string;
    updatedData: Partial<EMPLOYEE>;
  };
}

interface UpdateProfileAction {
  type: typeof EMPLOYEE_ACTION_TYPES.UPDATE_EMPLOYEE_PROFILE;
  payload: {
    updatedData: Partial<EMPLOYEE>;
  };
}
interface DeleteAction {
  type: typeof EMPLOYEE_ACTION_TYPES.DELETE_EMPLOYEE;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof EMPLOYEE_ACTION_TYPES.MULTIHARD_DELETE_EMPLOYEE;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof EMPLOYEE_ACTION_TYPES.MULTISOFT_DELETE_EMPLOYEE;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof EMPLOYEE_ACTION_TYPES.MULTI_RECOVER_EMPLOYEE;
  payload: string[];
}


interface SingleRecoverAction {
  type: typeof EMPLOYEE_ACTION_TYPES.SINGLE_RECOVER_EMPLOYEE;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof EMPLOYEE_ACTION_TYPES.SINGLE_HARD_DELETE_EMPLOYEE;
  payload: string;
}


interface SetLoadingAction {
  type: typeof EMPLOYEE_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof EMPLOYEE_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_EMPLOYEE =
  | FetchAllAction
  | FetchEmployeeTrashCountAction
  | FetchTrashAction
  | FetchEmployeeAction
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
  | UpdateProfileAction
  | SetErrorAction;