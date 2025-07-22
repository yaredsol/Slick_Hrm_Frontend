import { CONTROLLERACTION_ACTION_TYPES } from "../actiontypes";


export interface CONTROLLERACTION {
   id: string;
   contolleractionName: string;
    contolleractionAddress: string;
    contolleractioncompanyName: string;
    daysUntilHardDelete: number;
}


export interface CONTROLLERACTION_STATE {
  entities: Record<string, CONTROLLERACTION>;
  activeIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
}

// Action interfaces

interface FetchAllAction {
  type: typeof CONTROLLERACTION_ACTION_TYPES.FETCH_ALL_CONTROLLERACTION;
  payload: CONTROLLERACTION[];
}

interface FetchControllerAction {
  type: typeof CONTROLLERACTION_ACTION_TYPES.FETCH_CONTROLLERACTION;
  payload: CONTROLLERACTION[];
}

interface FetchByIdAction {
  type: typeof CONTROLLERACTION_ACTION_TYPES.FETCH_BY_ID_CONTROLLERACTION;
  payload: CONTROLLERACTION;
}

interface CreateAction {
  type: typeof CONTROLLERACTION_ACTION_TYPES.CREATE_CONTROLLERACTION;
  payload: CONTROLLERACTION;
}

interface SetLoadingAction {
  type: typeof CONTROLLERACTION_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof CONTROLLERACTION_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_CONTROLLERACTION =
  | FetchAllAction
  | FetchControllerAction
  | FetchByIdAction
  | CreateAction
  | SetLoadingAction
  | SetErrorAction;
