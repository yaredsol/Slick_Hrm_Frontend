import { Dispatch } from "redux";
import { CUSTOMER_ACTION_TYPES } from "../actiontypes";
import { ACTION_CUSTOMER, CUSTOMER } from "../actions/actionCustomer";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { customerApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface ApiResponse<T> {
  data: T;
  message?: string;
}

interface PagedResponse<T> {
  items: T[];
  totalCount: number;
}

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

export const fetchAllCustomers = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await customerApi().fetchAll(request);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.FETCH_ALL_CUSTOMERS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCustomers = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await customerApi().fetchTrash(request);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.FETCH_TRASH_CUSTOMERS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCustomer = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await customerApi().fetchCustomer();
    dispatch({
      type: CUSTOMER_ACTION_TYPES.FETCH_CUSTOMER,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await customerApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: CUSTOMER_ACTION_TYPES.FETCH_TRASH_CUSTOMER_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCustomer = (
  data: CUSTOMER,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await customerApi().create(data);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.CREATE_CUSTOMER,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCustomer = (
  id: string,
  data: Partial<CUSTOMER>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await customerApi().update(id, data);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.UPDATE_CUSTOMER,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCustomer = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    await customerApi().delete(id);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.DELETE_CUSTOMER,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCustomerById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await customerApi().fetchById(id);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.FETCH_BY_ID_CUSTOMER,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCustomers = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    await customerApi().multiSoftDelete(ids);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.MULTISOFT_DELETE_CUSTOMER,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCustomers = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    await customerApi().multiHardDelete(ids);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.MULTIHARD_DELETE_CUSTOMER,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCustomers = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    await customerApi().multiRecovery(ids);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.MULTI_RECOVER_CUSTOMER,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCustomer = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    await customerApi().singleRecovery(id);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.SINGLE_RECOVER_CUSTOMER,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCustomer = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CUSTOMER>) => {
  try {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: true });
    await customerApi().singleHardDelete(id);
    dispatch({
      type: CUSTOMER_ACTION_TYPES.SINGLE_HARD_DELETE_CUSTOMER,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CUSTOMER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const customerActions = {
  fetchAll: fetchAllCustomers,
  fetchTrash: fetchTrashCustomers,
  fetch: fetchCustomer,
  create: createCustomer,
  update: updateCustomer,
  delete: deleteCustomer,
  fetchById: fetchCustomerById,
  multiSoftDelete: multiSoftDeleteCustomers,
  multiHardDelete: multiHardDeleteCustomers,
  multiRecover: multiRecoverCustomers,
  singleRecover: singleRecoverCustomer,
  singleHardDelete: singleHardDeleteCustomer,
  fetchCount: fetchCount
};