import * as CAMPUS_REDUCER from "../../state/reducers/campusReducer";
import { CAMPUS_STATE } from "../../state/actions/actionCampus";


export const reducers = {  
CAMPUS_REDUCER: CAMPUS_REDUCER.CAMPUS_REDUCER
} 


export interface ApplicationState {
  CAMPUS_STATE: CAMPUS_STATE;
}