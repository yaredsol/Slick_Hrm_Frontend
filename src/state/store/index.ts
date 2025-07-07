import * as CAMPUS_REDUCER from "../../state/reducers/campusReducer";
import * as FUELTYPE_REDUCER from "../../state/reducers/fuelTypeReducer";
import { CAMPUS_STATE } from "../../state/actions/actionCampus";
import { FUELTYPE_STATE } from "../../state/actions/actionFuelType";
import { AUTH_STATE } from "../../state/actions/actionAuth";
import { AUTH_REDUCER } from "../reducers/authReducer";
import { loadingReducer } from "../reducers/loadingReducer";

export const reducers = {  
CAMPUS_REDUCER: CAMPUS_REDUCER.campusReducer,
FUELTYPE_REDUCER: FUELTYPE_REDUCER.fuelTypeReducer,
AUTH_REDUCER: AUTH_REDUCER,
loading: loadingReducer,
} 


export interface ApplicationState {
  FUELTYPE_STATE: FUELTYPE_STATE;
  CAMPUS_STATE: CAMPUS_STATE;
  AUTH_STATE:AUTH_STATE;
}