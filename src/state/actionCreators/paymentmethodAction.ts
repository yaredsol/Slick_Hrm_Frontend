import { Dispatch } from "redux";
import { PAYMENTMETHOD_ACTION_TYPES } from "../actiontypes";
import { ACTION_PAYMENTMETHOD, PAYMENTMETHOD } from "../actions/actionPaymentmethod";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { paymentMethodApi } from "./Api";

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

export const fetchAllPaymentMethods = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentMethodApi().fetchAll(request);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.FETCH_ALL_PAYMENTMETHOD,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashPaymentMethods = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentMethodApi().fetchTrash(request);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.FETCH_TRASH_PAYMENTMETHODS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchPaymentMethod = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentMethodApi().fetchPaymentMethod();
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.FETCH_PAYMENTMETHOD,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentMethodApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.FETCH_TRASH_PAYMENTMETHOD_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createPaymentMethod = (
  data: PAYMENTMETHOD,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentMethodApi().create(data);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.CREATE_PAYMENTMETHOD,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updatePaymentMethod = (
  id: string,
  data: Partial<PAYMENTMETHOD>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentMethodApi().update(id, data);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.UPDATE_PAYMENTMETHOD,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deletePaymentMethod = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentMethodApi().delete(id);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.DELETE_PAYMENTMETHOD,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchPaymentMethodById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentMethodApi().fetchById(id);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.FETCH_BY_ID_PAYMENTMETHOD,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeletePaymentMethods = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentMethodApi().multiSoftDelete(ids);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.MULTISOFT_DELETE_PAYMENTMETHOD,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeletePaymentMethods = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentMethodApi().multiHardDelete(ids);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.MULTIHARD_DELETE_PAYMENTMETHOD,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverPaymentMethods = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentMethodApi().multiRecovery(ids);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.MULTI_RECOVER_PAYMENTMETHOD,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverPaymentMethod = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentMethodApi().singleRecovery(id);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.SINGLE_RECOVER_PAYMENTMETHOD,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeletePaymentMethod = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENTMETHOD>) => {
  try {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentMethodApi().singleHardDelete(id);
    dispatch({
      type: PAYMENTMETHOD_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENTMETHOD,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENTMETHOD_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const paymentMethodActions = {
  fetchAll: fetchAllPaymentMethods,
  fetchTrash: fetchTrashPaymentMethods,
  fetch: fetchPaymentMethod,
  create: createPaymentMethod,
  update: updatePaymentMethod,
  delete: deletePaymentMethod,
  fetchById: fetchPaymentMethodById,
  multiSoftDelete: multiSoftDeletePaymentMethods,
  multiHardDelete: multiHardDeletePaymentMethods,
  multiRecover: multiRecoverPaymentMethods,
  singleRecover: singleRecoverPaymentMethod,
  singleHardDelete: singleHardDeletePaymentMethod,
};
