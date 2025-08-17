import { Dispatch } from "redux";
import { PAYMENT_REQUEST_ACTION_TYPES } from "../actiontypes";
import { ACTION_PAYMENT_REQUEST, PAYMENT_REQUEST } from "../actions/actionPaymentRequest";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { paymentRequestApi } from "./Api";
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

export const fetchAllPaymentRequests = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestApi().fetchAll(request);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.FETCH_ALL_PAYMENT_REQUEST,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashPaymentRequests = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestApi().fetchTrash(request);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUESTS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchPaymentRequest = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestApi().fetchPaymentRequest();
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.FETCH_PAYMENT_REQUEST,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUEST_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createPaymentRequest = (
  data: PAYMENT_REQUEST,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestApi().create(data);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.CREATE_PAYMENT_REQUEST,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updatePaymentRequest = (
  id: string,
  data: Partial<PAYMENT_REQUEST>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestApi().update(id, data);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.UPDATE_PAYMENT_REQUEST,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deletePaymentRequest = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestApi().delete(id);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.DELETE_PAYMENT_REQUEST,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchPaymentRequestById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestApi().fetchById(id);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.FETCH_BY_ID_PAYMENT_REQUEST,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeletePaymentRequests = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestApi().multiSoftDelete(ids);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.MULTISOFT_DELETE_PAYMENT_REQUEST,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeletePaymentRequests = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestApi().multiHardDelete(ids);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.MULTIHARD_DELETE_PAYMENT_REQUEST,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverPaymentRequests = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestApi().multiRecovery(ids);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.MULTI_RECOVER_PAYMENT_REQUEST,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverPaymentRequest = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestApi().singleRecovery(id);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.SINGLE_RECOVER_PAYMENT_REQUEST,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeletePaymentRequest = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestApi().singleHardDelete(id);
    dispatch({
      type: PAYMENT_REQUEST_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENT_REQUEST,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const paymentRequestActions = {
  fetchAll: fetchAllPaymentRequests,
  fetchTrash: fetchTrashPaymentRequests,
  fetch: fetchPaymentRequest,
  create: createPaymentRequest,
  update: updatePaymentRequest,
  delete: deletePaymentRequest,
  fetchById: fetchPaymentRequestById,
  multiSoftDelete: multiSoftDeletePaymentRequests,
  multiHardDelete: multiHardDeletePaymentRequests,
  multiRecover: multiRecoverPaymentRequests,
  singleRecover: singleRecoverPaymentRequest,
  singleHardDelete: singleHardDeletePaymentRequest,
};