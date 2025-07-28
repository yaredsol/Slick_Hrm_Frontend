import * as CAMPUS_REDUCER from "../../state/reducers/campusReducer";
import { CAMPUS_STATE } from "../actions/actionCampus";
import * as FUELTYPE_REDUCER from "../../state/reducers/fuelTypeReducer";
import { FUELTYPE_STATE } from "../actions/actionFuelType";
import * as BRANCH_REDUCER from "../../state/reducers/branchReducer";
import { BRANCH_STATE } from "../actions/actionBranch";
import * as CARBRAND_REDUCER from "../../state/reducers/carBrandReducer";
import { CARBRAND_STATE } from "../actions/actionCarBrand";
import * as COMPANY_REDUCER from "../../state/reducers/companyReducer";
import { COMPANY_STATE } from "../actions/actionCompany";
import * as CUSTOMER_REDUCER from "../../state/reducers/customerReducer";
import { CUSTOMER_STATE } from "../actions/actionCustomer";

import * as BUSINESSGROUP_REDUCER from "../../state/reducers/businessGroupReducer";
import { BUSINESSGROUP_STATE } from "../actions/actionBusinessGroup";


import { AUTH_STATE } from "../actions/actionAuth";
import { AUTH_REDUCER } from "../reducers/authReducer";
import { loadingReducer } from "../reducers/loadingReducer";

export const reducers = {  
CAMPUS_REDUCER: CAMPUS_REDUCER.campusReducer,
CARBRAND_REDUCER:CARBRAND_REDUCER.carBrandReducer,
BRANCH_REDUCER: BRANCH_REDUCER.branchReducer,
FUELTYPE_REDUCER: FUELTYPE_REDUCER.fuelTypeReducer,
COMPANY_REDUCER: COMPANY_REDUCER.companyReducer,
CUSTOMER_REDUCER: CUSTOMER_REDUCER.customerReducer,
BUSINESSGROUP_REDUCER: BUSINESSGROUP_REDUCER.businessGroupReducer,

AUTH_REDUCER: AUTH_REDUCER,
loading: loadingReducer,
} 


export interface ApplicationState {
  FUELTYPE_STATE: FUELTYPE_STATE;
  CAMPUS_STATE: CAMPUS_STATE;
  CARBRAND_STATE: CARBRAND_STATE;
  BRANCH_STATE: BRANCH_STATE;
  COMPANY_STATE: COMPANY_STATE;
  CUSTOMER_STATE: CUSTOMER_STATE;
 BUSINESSGROUP_STATE: BUSINESSGROUP_STATE;

  AUTH_STATE:AUTH_STATE;
}