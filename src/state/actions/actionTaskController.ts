import { TASKCONTROLLER_ACTION_TYPES } from "../actiontypes";

export interface TASKCONTROLLER {
  id: string;
  displayController: string;
  routingController: string;
  controllerDesciption: string;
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

interface FetchByIdAction {
  type: typeof TASKCONTROLLER_ACTION_TYPES.FETCH_BY_ID_TASKCONTROLLER;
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
  | FetchByIdAction
  | SetLoadingAction
  | SetErrorAction;
