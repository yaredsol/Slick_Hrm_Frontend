import * as CAMPUS_REDUCER from "../../state/reducers/campusReducer";
import * as FUELTYPE_REDUCER from "../../state/reducers/fuelTypeReducer";
import * as BRANCH_REDUCER from "../../state/reducers/branchReducer";
import { CAMPUS_STATE } from "../actions/actionCampus";
import { FUELTYPE_STATE } from "../actions/actionFuelType";
import { BRANCH_STATE } from "../actions/actionBranch";
import { AUTH_STATE } from "../actions/actionAuth";
import { AUTH_REDUCER } from "../reducers/authReducer";
import { loadingReducer } from "../reducers/loadingReducer";

export const reducers = {  
CAMPUS_REDUCER: CAMPUS_REDUCER.campusReducer,
BRANCH_REDUCER: BRANCH_REDUCER.branchReducer,
FUELTYPE_REDUCER: FUELTYPE_REDUCER.fuelTypeReducer,
AUTH_REDUCER: AUTH_REDUCER,
loading: loadingReducer,
} 


export interface ApplicationState {
  FUELTYPE_STATE: FUELTYPE_STATE;
  CAMPUS_STATE: CAMPUS_STATE;
  BRANCH_STATE: BRANCH_STATE;
  AUTH_STATE:AUTH_STATE;
}