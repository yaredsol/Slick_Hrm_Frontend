import { DASHBOARD_ACTION_TYPES } from "../actiontypes";

// Define interfaces based on your actual DTOs
export interface GetNoOfApprovedTransportPerforma {
  noOfTransportPerforoma: number;
}

export interface GetNoOfClientApprovedTransportPerforma {
  noOfClieentApprovedTransportPerforoma: number;
}

export interface GetNoOfClientApprovedCarPerforma {
  noOfClieentApprovedCarPerforoma: number;
}

export interface GetNoOfClientApprovedCarSales {
  noOfClieentApprovedCarSales: number;
}

export interface GetNoOfUsers {
  noOfUsers: number;
}

export interface GetNoOfCustomers {
  noOfCustomers: number;
}

export interface GetNoOfGRNs {
  NoOfGRNs: number;
  SoldItemsCount: number;
  TotalApprovedItemsCount: number;
  TotalGRNsCount: number;
  TotalCost: number | null;
}

export interface GetCarSales {
  TotalCarSalesAmount: number | null;
  RemainingAmount: number | null;
  CollectedAmount: number | null;
}

export interface GetTransportPerformaSales {
  TotalTransportPerformaSalesAmount: number | null;
  RemainingTransportPerformaAmount: number | null;
  CollectedTransportPerformaAmount: number | null;
  TotalPaymentExpenseAmount: number | null;
  TotalPaymentExpenseSettledAmount: number | null;
}

export interface BranchGRNItemCountStatusDto {
  BranchName: string;
  TotalStock: number;
  TotalSold: number;
}

// Main dashboard summary interface
export interface DASHBOARD {
  transportPerforma: GetNoOfApprovedTransportPerforma;
  clientApprovedTransportPerforma: GetNoOfClientApprovedTransportPerforma;
  clientApprovedCarPerforma: GetNoOfClientApprovedCarPerforma;
  clientApprovedCarSales: GetNoOfClientApprovedCarSales;
  users: GetNoOfUsers;
  customers: GetNoOfCustomers;
  grNs: GetNoOfGRNs;
  carSales: GetCarSales;
  transportSales: GetTransportPerformaSales;
  branchSales: BranchGRNItemCountStatusDto[];
}

export interface DASHBOARD_STATE {
  // Combined summary data
  data: DASHBOARD | null;

  // Individual metric states
  approvedTransportPerformas: GetNoOfApprovedTransportPerforma | null;
  clientApprovedTransportPerformas: GetNoOfClientApprovedTransportPerforma | null;
  clientApprovedCarPerformas: GetNoOfClientApprovedCarPerforma | null;
  clientApprovedCarSales: GetNoOfClientApprovedCarSales | null;
  usersCount: GetNoOfUsers | null;
  customersCount: GetNoOfCustomers | null;
  grnStatistics: GetNoOfGRNs | null;
  carSalesAmount: GetCarSales | null;
  transportSalesAmount: GetTransportPerformaSales | null;
  branchSales: BranchGRNItemCountStatusDto[] | null;

  loading: boolean;
  error: string | null;
  lastUpdated?: number;
}

// Action interfaces
interface FetchDashboardSummaryAction {
  type: typeof DASHBOARD_ACTION_TYPES.FETCH_ALL_DASHBOARD_SUMMERY;
  payload: DASHBOARD;
}

// Individual metric actions
interface SetApprovedTransportPerformasAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_APPROVED_TRANSPORT_PERFORMAS;
  payload: GetNoOfApprovedTransportPerforma;
}

interface SetClientApprovedTransportPerformasAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_CLIENT_APPROVED_TRANSPORT_PERFORMAS;
  payload: GetNoOfClientApprovedTransportPerforma;
}

interface SetClientApprovedCarPerformasAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_CLIENT_APPROVED_CAR_PERFORMAS;
  payload: GetNoOfClientApprovedCarPerforma;
}

interface SetClientApprovedCarSalesAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_CLIENT_APPROVED_CAR_SALES;
  payload: GetNoOfClientApprovedCarSales;
}

interface SetUsersCountAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_USERS_COUNT;
  payload: GetNoOfUsers;
}

interface SetCustomersCountAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_CUSTOMERS_COUNT;
  payload: GetNoOfCustomers;
}

interface SetGRNStatisticsAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_GRN_STATISTICS;
  payload: GetNoOfGRNs;
}

interface SetCarSalesAmountAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_CAR_SALES_AMOUNT;
  payload: GetCarSales;
}

interface SetTransportSalesAmountAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_TRANSPORT_SALES_AMOUNT;
  payload: GetTransportPerformaSales;
}

interface SetBranchSalesAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_BRANCH_SALES;
  payload: BranchGRNItemCountStatusDto[];
}

interface SetLoadingAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof DASHBOARD_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_DASHBOARD =
  | FetchDashboardSummaryAction
  | SetApprovedTransportPerformasAction
  | SetClientApprovedTransportPerformasAction
  | SetClientApprovedCarPerformasAction
  | SetClientApprovedCarSalesAction
  | SetUsersCountAction
  | SetCustomersCountAction
  | SetGRNStatisticsAction
  | SetCarSalesAmountAction
  | SetTransportSalesAmountAction
  | SetBranchSalesAction
  | SetLoadingAction
  | SetErrorAction;
