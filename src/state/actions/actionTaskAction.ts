import { TASKACTION_ACTION_TYPES } from "../actiontypes";

export interface TASKACTION {
  id: number;
  actionName: string;
  actionDesciption?: string;
}

export interface TASKACTION_STATE {
   entities: Record<number, TASKACTION>; 
  activeIds: number[];   
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
}


interface FetchAllAction {
  type: typeof TASKACTION_ACTION_TYPES.FETCH_ALL_TASKACTION;
  payload: TASKACTION[];
}

interface FetchTaskAction {
  type: typeof TASKACTION_ACTION_TYPES.FETCH_TASKACTION;
  payload: TASKACTION[];
}

interface FetchByIdTaskAction {
  type: typeof TASKACTION_ACTION_TYPES.FETCH_BY_ID_TASKACTION;
  payload: TASKACTION;
}

interface CreateTaskAction {
  type: typeof TASKACTION_ACTION_TYPES.CREATE_TASKACTION;
  payload: TASKACTION;
}

interface SetLoadingAction {
  type: typeof TASKACTION_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof TASKACTION_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_TASK_ACTION =
  | FetchAllAction
  | FetchTaskAction
  | FetchByIdTaskAction
  | CreateTaskAction
  | SetLoadingAction
  | SetErrorAction;
