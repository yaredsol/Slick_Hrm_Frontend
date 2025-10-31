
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
import * as Role_REDUCER from "../../state/reducers/roleReducer";
import { ROLE_STATE } from "../actions/actionRole";
import * as SUPPLIERTYPE_REDUCER from "../../state/reducers/supplierTypeReducer";
import { SUPPLIERTYPE_STATE } from "../actions/actionSupplierType";
import * as CAR_REDUCER from "../../state/reducers/carReducer";
import { CAR_STATE } from "../actions/actionCar";
import * as CARCOLOR_REDUCER from "../../state/reducers/carColorReducer";
import { CARCOLOR_STATE } from "../actions/actionCarColor";
import * as ROLE_PERMISSION_REDUCER from "../../state/reducers/rolepermissionReducer";
import { ROLE_PERMISSION_STATE } from "../actions/actionRolePermission";
import * as TASKACTION_REDUCER from "../../state/reducers/taskactionReducer";
import { TASKACTION_STATE } from "../actions/actionTaskAction";
import * as CARBODYTYPE_REDUCER from "../../state/reducers/carBodyTypeReducer";
import { CARBODYTYPE_STATE } from "../actions/actionCarBodyType";
import * as CARDRIVETYPE_REDUCER from "../../state/reducers/carDriveTypeReducer";
import { CARDRIVETYPE_STATE } from "../actions/actionCarDriveType";
import * as CONTROLLERACTION_REDUCER from "../../state/reducers/controlleractionReducer";
import { CONTROLLERACTION_STATE } from "../actions/actionControllerAction";
import * as PERMISSION_REDUCER from "../../state/reducers/permissionReducer";
import { PERMISSION_STATE } from "../actions/actionPermisson";
import * as SUPPLIER_REDUCER from "../../state/reducers/supplierReducer";
import { SUPPLIER_STATE } from "../actions/actionSupplier";
import * as TASKCONTROLLER_REDUCER from "../../state/reducers/taskcontrollerReducer";
import { TASKCONTROLLER_STATE } from "../actions/actionTaskController";
import * as COMPANYACCOUNT_REDUCER from "../../state/reducers/companyaccountReducer";
import { COMPANYACCOUNT_STATE } from "../actions/actioncompanyaccount";
import * as TRANSPORT_PERFORMA_REDUCER from "../../state/reducers/tp_performaReducer";
import { TRANSPORT_PERFORMA_STATE } from "../actions/actionTransportPerforma";
import * as CARPERFORMA_REDUCER from "../../state/reducers/carperformaReducer";
import { CARPERFORMA_STATE } from "../actions/actionCarPerforma";

import * as PAYMENTMETHOD_REDUCER from "../../state/reducers/paymentmethodeducer";
import { PAYMENTMETHOD_STATE } from "../actions/actionPaymentmethod";

import * as SPECIALINSTRUCTION_REDUCER from "../../state/reducers/specialinstructionReducer";
import { SPECIALINSTRUCTION_STATE } from "../actions/actionSpecialinstraction";

import * as CANCELLATIONPOLICY_REDUCER from "../../state/reducers/cancellationpolicyReducer";
import { CANCELLATION_POLICY_STATE } from "../actions/actionCancellationPolicy";

import * as TERM_AND_CONDITION_REDUCER from "../../state/reducers/term&conditionReducer";
import { TERM_AND_CONDITION_STATE } from "../actions/actionTerm&Condition";

import * as EMPLOYEE_REDUCER from "../../state/reducers/employeeReducer";
import { EMPLOYEE_STATE } from "../actions/actionEmployee";

import * as PAYMENT_REQUEST_SETTLEMENT_REDUCER from "../../state/reducers/payment_request_settlementReducer";
import { PAYMENT_REQUEST_SETTLEMENT_STATE } from "../actions/actionPaymentRequestSettlement";


import * as PAYMENT_REQUEST_REDUCER from "../../state/reducers/paymentrequestReducer";
import { PAYMENT_REQUEST_STATE } from "../actions/actionPaymentRequest";

import * as GRN_REDUCER from "../../state/reducers/grnReducer";
import { GRN_STATE } from "../actions/actionGRN";
import * as DASHBOARD_REDUCER from "../../state/reducers/dashboardReducer";
import { DASHBOARD_STATE } from "../actions/actionDashboard";
import { NOTIFICATION_STATE } from "../actions/actionNotification";
import * as NOTIFICATION_REDUCER from "../reducers/notificationReducer";
import * as CARSALE_REDUCER from "../reducers/carSaleReducer";
import { CAR_SALE_STATE } from "../actions/actionCarSale";

import * as PAYMENT_COLLECTION_REDUCER from "../reducers/paymentcollectionReducer";
import { PAYMENT_COLLECTION_STATE } from "../actions/actionPaymentCollection";

import * as CARRIER_REDUCER from "../../state/reducers/carrierReducer";
import { CARRIER_STATE } from "../actions/actionCarrier";

import * as LOAN_REDUCER from "../../state/reducers/LoanReducer";
import { LOAN_STATE } from "../actions/actionLoan";

import * as RTGS_REDUCER from "../../state/reducers/rtgsReducer";
import { RTGS_STATE } from "../actions/actionRtgs";

import * as BANK_STATEMENT_REDUCER from "../../state/reducers/bankstatementReducer";
import { BANK_STATEMENT_STATE } from "../actions/actionBankStatement";


import { AUTH_STATE } from "../actions/actionAuth";
import { AUTH_REDUCER } from "../reducers/authReducer";
import { loadingReducer } from "../reducers/loadingReducer";

export const reducers = {  
CARBRAND_REDUCER:CARBRAND_REDUCER.carBrandReducer,
BRANCH_REDUCER: BRANCH_REDUCER.branchReducer,
FUELTYPE_REDUCER: FUELTYPE_REDUCER.fuelTypeReducer,
COMPANY_REDUCER: COMPANY_REDUCER.companyReducer,
CUSTOMER_REDUCER: CUSTOMER_REDUCER.customerReducer,
BUSINESSGROUP_REDUCER: BUSINESSGROUP_REDUCER.businessGroupReducer,
ROLE_REDUCER: Role_REDUCER.roleReducer,
SUPPLIERTYPE_REDUCER: SUPPLIERTYPE_REDUCER.suppliertypeReducer,
CAR_REDUCER: CAR_REDUCER.carReducer,
CARCOLOR_REDUCER: CARCOLOR_REDUCER.carColorReducer,
ROLE_PERMISSION_REDUCER:ROLE_PERMISSION_REDUCER.rolePermissionReducer,
TASKACTION_REDUCER:TASKACTION_REDUCER.taskactionReducer,
CARBODYTYPE_REDUCER:CARBODYTYPE_REDUCER.carBodyTypeReducer,
CARDRIVETYPE_REDUCER:CARDRIVETYPE_REDUCER.carDriveTypeReducer,
CONTROLLERACTION_REDUCER:CONTROLLERACTION_REDUCER.controllerReducer,
PERMISSION_REDUCER:PERMISSION_REDUCER.permissionReducer,
SUPPLIER_REDUCER:SUPPLIER_REDUCER.supplierReducer,
TASKCONTROLLER_REDUCER:TASKCONTROLLER_REDUCER.taskcontrollerReducer,
COMPANYACCOUNT_REDUCER:COMPANYACCOUNT_REDUCER.companyAccountReducer,
TRANSPORT_PERFORMA_REDUCER:TRANSPORT_PERFORMA_REDUCER.transportPerformaReducer,
CARPERFORMA_REDUCER:CARPERFORMA_REDUCER.carPerformaReducer,
PAYMENTMETHOD_REDUCER:PAYMENTMETHOD_REDUCER.paymentMethodReducer,
SPECIALINSTRUCTION_REDUCER:SPECIALINSTRUCTION_REDUCER.specialinstructionReducer,
CANCELLATIONPOLICY_REDUCER:CANCELLATIONPOLICY_REDUCER.cancellationPolicyReducer,
TERM_AND_CONDITION_REDUCER:TERM_AND_CONDITION_REDUCER.termAndConditionReducer,
EMPLOYEE_REDUCER:EMPLOYEE_REDUCER.employeeReducer,
PAYMENT_REQUEST_SETTLEMENT_REDUCER:PAYMENT_REQUEST_SETTLEMENT_REDUCER.paymentRequestSettlementReducer,
PAYMENT_REQUEST_REDUCER:PAYMENT_REQUEST_REDUCER.paymentRequestReducer,
GRN_REDUCER:GRN_REDUCER.grnReducer,
NOTIFICATION_REDUCER:NOTIFICATION_REDUCER.notificationReducer,
DASHBOARD_REDUCER:DASHBOARD_REDUCER.dashboardReducer,
CARSALE_REDUCER:CARSALE_REDUCER.carSaleReducer,
CARRIER_REDUCER:CARRIER_REDUCER.carrierReducer,
BANK_STATEMENT_REDUCER:BANK_STATEMENT_REDUCER.bankStatementReducer,
PAYMENT_COLLECTION_REDUCER:PAYMENT_COLLECTION_REDUCER.paymentCollectionReducer,
RTGS_REDUCER:RTGS_REDUCER.rtgsReducer,
LOAN_REDUCER: LOAN_REDUCER .loanReducer,
AUTH_REDUCER: AUTH_REDUCER,
loading: loadingReducer,
} 


export interface ApplicationState {
  FUELTYPE_STATE: FUELTYPE_STATE;
  CARBRAND_STATE: CARBRAND_STATE;
  BRANCH_STATE: BRANCH_STATE;
  COMPANY_STATE: COMPANY_STATE;
  CUSTOMER_STATE: CUSTOMER_STATE;
  BUSINESSGROUP_STATE: BUSINESSGROUP_STATE;
  SUPPLIERTYPE_STATE: SUPPLIERTYPE_STATE;
  CAR_STATE: CAR_STATE;
  CARCOLOR_STATE:CARCOLOR_STATE;
  ROLE_PERMISSION_STATE:ROLE_PERMISSION_STATE;
  TASKACTION_STATE:TASKACTION_STATE;
  CARBODYTYPE_STATE:CARBODYTYPE_STATE;
  CARDRIVETYPE_STATE:CARDRIVETYPE_STATE;
  CONTROLLERACTION_STATE:CONTROLLERACTION_STATE;
  PERMISSION_STATE:PERMISSION_STATE;
  SUPPLIER_STATE:SUPPLIER_STATE;
  TASKCONTROLLER_STATE:TASKCONTROLLER_STATE;
  COMPANYACCOUNT_STATE :COMPANYACCOUNT_STATE;
  TRANSPORT_PERFORMA_STATE:TRANSPORT_PERFORMA_STATE;
  CARPERFORMA_STATE:CARPERFORMA_STATE;
  PAYMENTMETHOD_STATE:PAYMENTMETHOD_STATE;
  SPECIALINSTRUCTION_STATE:SPECIALINSTRUCTION_STATE;
  CANCELLATION_POLICY_STATE:CANCELLATION_POLICY_STATE;
  TERM_AND_CONDITION_STATE:TERM_AND_CONDITION_STATE;
  EMPLOYEE_STATE:EMPLOYEE_STATE;
  PAYMENT_REQUEST_SETTLEMENT_STATE:PAYMENT_REQUEST_SETTLEMENT_STATE,
  PAYMENT_REQUEST_STATE:PAYMENT_REQUEST_STATE,
  GRN_STATE:GRN_STATE,
  DASHBAORD_STATE:DASHBOARD_STATE,
  NOTIFICATION_STATE:NOTIFICATION_STATE,
  CAR_SALE_STATE:CAR_SALE_STATE,
  PAYMENT_COLLECTION_STATE:PAYMENT_COLLECTION_STATE,
  RTGS_STATE:RTGS_STATE,
  LOAN_STATE : LOAN_STATE,
  CARRIER_STATE:CARRIER_STATE,
  BANK_STATEMENT_STATE:BANK_STATEMENT_STATE,
  ROLE_STATE: ROLE_STATE;
  AUTH_STATE:AUTH_STATE;
}