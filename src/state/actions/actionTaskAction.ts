import { TASKACTION_ACTION_TYPES } from "../actiontypes";

export interface TASKACTION {
  id: string;
  taskactionName: string;
  taskactionAddress: string;
  taskactioncompanyName: string;
  daysUntilHardDelete: number;
}

export interface TASKACTION_STATE {
  entities: Record<string, TASKACTION>;
  activeIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
}

// Action interfaces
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
