import { TASKCONTROLLER_ACTION_TYPES } from "../actiontypes";

export interface TASKCONTROLLER {
  id: string;
  taskcontrollerName: string;
  taskcontrollerAddress: string;
  taskcontrollercompanyName: string;
  daysUntilHardDelete: number;
}

export interface TASKCONTROLLER_STATE {
  entities: Record<string, TASKCONTROLLER>;
  activeIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
}

// Action interfaces

interface FetchAllAction {
  type: typeof TASKCONTROLLER_ACTION_TYPES.FETCH_ALL_TASKCONTROLLER;
  payload: TASKCONTROLLER[];
}

interface FetchTaskControllerAction {
  type: typeof TASKCONTROLLER_ACTION_TYPES.FETCH_TASKCONTROLLER;
  payload: TASKCONTROLLER[];
}

interface FetchByIdAction {
  type: typeof TASKCONTROLLER_ACTION_TYPES.FETCH_BY_ID_TASKCONTROLLER;
  payload: TASKCONTROLLER;
}

interface CreateAction {
  type: typeof TASKCONTROLLER_ACTION_TYPES.CREATE_TASKCONTROLLER;
  payload: TASKCONTROLLER;
}

interface SetLoadingAction {
  type: typeof TASKCONTROLLER_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof TASKCONTROLLER_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_TASKCONTROLLER =
  | FetchAllAction
  | FetchTaskControllerAction
  | FetchByIdAction
  | CreateAction
  | SetLoadingAction
  | SetErrorAction;
