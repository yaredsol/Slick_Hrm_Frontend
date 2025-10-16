import { Dispatch } from "redux";
import { DASHBOARD_ACTION_TYPES } from "../actiontypes";
import { ACTION_DASHBOARD } from "../actions/actionDashboard"; // Remove DASHBOARD import
import { dashboardApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message ||
  err?.response?.data ||
  err.message ||
  "An unknown error occurred";

// Individual dashboard actions
export const fetchApprovedTransportPerformas =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_DASHBOARD>) => {
    try {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: true });

      const response = await dashboardApi().getApprovedTransportPerformas();

      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_APPROVED_TRANSPORT_PERFORMAS,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

export const fetchClientApprovedTransportPerformas =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_DASHBOARD>) => {
    try {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: true });

      const response =
        await dashboardApi().getClientApprovedTransportPerformas();

      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_CLIENT_APPROVED_TRANSPORT_PERFORMAS,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

export const fetchClientApprovedCarPerformas =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_DASHBOARD>) => {
    try {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: true });

      const response = await dashboardApi().getClientApprovedCarPerformas();

      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_CLIENT_APPROVED_CAR_PERFORMAS,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

export const fetchClientApprovedCarSales =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_DASHBOARD>) => {
    try {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: true });

      const response = await dashboardApi().getClientApprovedCarSales();

      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_CLIENT_APPROVED_CAR_SALES,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

export const fetchUsersCount =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_DASHBOARD>) => {
    try {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: true });

      const response = await dashboardApi().getUsersCount();

      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_USERS_COUNT,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

export const fetchCustomersCount =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_DASHBOARD>) => {
    try {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: true });

      const response = await dashboardApi().getCustomersCount();

      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_CUSTOMERS_COUNT,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

export const fetchGRNStatistics =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_DASHBOARD>) => {
    try {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: true });

      const response = await dashboardApi().getGRNStatistics();

      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_GRN_STATISTICS,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

export const fetchCarSalesAmount =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_DASHBOARD>) => {
    try {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: true });

      const response = await dashboardApi().getCarSalesAmount();

      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_CAR_SALES_AMOUNT,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

export const fetchTransportSalesAmount =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_DASHBOARD>) => {
    try {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: true });

      const response = await dashboardApi().getTransportSalesAmount();

      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_TRANSPORT_SALES_AMOUNT,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

export const fetchBranchSales =
  (onSuccess: SuccessCallback, onError: ErrorCallback) =>
  async (dispatch: Dispatch<ACTION_DASHBOARD>) => {
    try {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: true });

      const response = await dashboardApi().getBranchSales();

      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_BRANCH_SALES,
        payload: response.data,
      });

      onSuccess?.();
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      dispatch({
        type: DASHBOARD_ACTION_TYPES.SET_ERROR,
        payload: errorMessage,
      });
      onError?.(errorMessage);
    } finally {
      dispatch({ type: DASHBOARD_ACTION_TYPES.SET_LOADING, payload: false });
    }
  };

export const dashboardActions = {
  fetchApprovedTransportPerformas,
  fetchClientApprovedTransportPerformas,
  fetchClientApprovedCarPerformas,
  fetchClientApprovedCarSales,
  fetchUsersCount,
  fetchCustomersCount,
  fetchGRNStatistics,
  fetchCarSalesAmount,
  fetchTransportSalesAmount,
  fetchBranchSales,
};
