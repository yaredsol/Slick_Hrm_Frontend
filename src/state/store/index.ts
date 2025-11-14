

import * as BUSINESSGROUP_REDUCER from "../../state/reducers/businessGroupReducer";
import { BUSINESSGROUP_STATE } from "../actions/actionBusinessGroup";
import { AUTH_STATE } from "../actions/actionAuth";
import { AUTH_REDUCER } from "../reducers/authReducer";
import { loadingReducer } from "../reducers/loadingReducer";

export const reducers = {  
BUSINESSGROUP_REDUCER: BUSINESSGROUP_REDUCER.businessGroupReducer,
AUTH_REDUCER: AUTH_REDUCER,
loading: loadingReducer,
} 


export interface ApplicationState {
  BUSINESSGROUP_STATE: BUSINESSGROUP_STATE;
  AUTH_STATE:AUTH_STATE;
}