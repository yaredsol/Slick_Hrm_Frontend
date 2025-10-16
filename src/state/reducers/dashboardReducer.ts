import { DASHBOARD_ACTION_TYPES } from "../actiontypes";
import {
  ACTION_DASHBOARD,
  DASHBOARD_STATE,
  DASHBOARD,
  GetNoOfApprovedTransportPerforma,
  GetNoOfClientApprovedTransportPerforma,
  GetNoOfClientApprovedCarPerforma,
  GetNoOfClientApprovedCarSales,
  GetNoOfUsers,
  GetNoOfCustomers,
  GetNoOfGRNs,
  GetCarSales,
  GetTransportPerformaSales,
  BranchGRNItemCountStatusDto,
} from "../actions/actionDashboard";

const initialState: DASHBOARD_STATE = {
  data: null,

  approvedTransportPerformas: null,
  clientApprovedTransportPerformas: null,
  clientApprovedCarPerformas: null,
  clientApprovedCarSales: null,
  usersCount: null,
  customersCount: null,
  grnStatistics: null,
  carSalesAmount: null,
  transportSalesAmount: null,
  branchSales: null,

  loading: false,
  error: null,
  lastUpdated: undefined,
};

export const dashboardReducer = (
  state: DASHBOARD_STATE = initialState,
  action: ACTION_DASHBOARD
): DASHBOARD_STATE => {
  switch (action.type) {
    case DASHBOARD_ACTION_TYPES.FETCH_ALL_DASHBOARD_SUMMERY: {
      const payload = action.payload as DASHBOARD; // Type narrowing
      if (!payload) return state;

      return {
        ...state,
        data: payload,
        approvedTransportPerformas: payload.transportPerforma,
        clientApprovedTransportPerformas: payload.clientApprovedTransportPerforma,
        clientApprovedCarPerformas: payload.clientApprovedCarPerforma,
        clientApprovedCarSales: payload.clientApprovedCarSales,
        usersCount: payload.users,
        customersCount: payload.customers,
        grnStatistics: payload.grNs,
        carSalesAmount: payload.carSales,
        transportSalesAmount: payload.transportSales,
        branchSales: payload.branchSales,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    case DASHBOARD_ACTION_TYPES.SET_APPROVED_TRANSPORT_PERFORMAS:
      return {
        ...state,
        approvedTransportPerformas: action.payload as GetNoOfApprovedTransportPerforma,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case DASHBOARD_ACTION_TYPES.SET_CLIENT_APPROVED_TRANSPORT_PERFORMAS:
      return {
        ...state,
        clientApprovedTransportPerformas:
          action.payload as GetNoOfClientApprovedTransportPerforma,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case DASHBOARD_ACTION_TYPES.SET_CLIENT_APPROVED_CAR_PERFORMAS:
      return {
        ...state,
        clientApprovedCarPerformas: action.payload as GetNoOfClientApprovedCarPerforma,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case DASHBOARD_ACTION_TYPES.SET_CLIENT_APPROVED_CAR_SALES:
      return {
        ...state,
        clientApprovedCarSales: action.payload as GetNoOfClientApprovedCarSales,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case DASHBOARD_ACTION_TYPES.SET_USERS_COUNT:
      return {
        ...state,
        usersCount: action.payload as GetNoOfUsers,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case DASHBOARD_ACTION_TYPES.SET_CUSTOMERS_COUNT:
      return {
        ...state,
        customersCount: action.payload as GetNoOfCustomers,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case DASHBOARD_ACTION_TYPES.SET_GRN_STATISTICS:
      return {
        ...state,
        grnStatistics: action.payload as GetNoOfGRNs,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case DASHBOARD_ACTION_TYPES.SET_CAR_SALES_AMOUNT:
      return {
        ...state,
        carSalesAmount: action.payload as GetCarSales,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case DASHBOARD_ACTION_TYPES.SET_TRANSPORT_SALES_AMOUNT:
      return {
        ...state,
        transportSalesAmount: action.payload as GetTransportPerformaSales,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case DASHBOARD_ACTION_TYPES.SET_BRANCH_SALES:
      return {
        ...state,
        branchSales: action.payload as BranchGRNItemCountStatusDto[],
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case DASHBOARD_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload as boolean,
      };

    case DASHBOARD_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload as string | null,
        loading: false,
      };

    default:
      return state;
  }
};
