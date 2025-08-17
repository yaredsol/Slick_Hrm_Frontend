import { Dispatch } from "redux";
import { PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES } from "../actiontypes";
import { ACTION_PAYMENT_REQUEST_SETTLEMENT, PAYMENT_REQUEST_SETTLEMENT } from "../actions/actionPaymentRequestSettlement";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { paymentRequestSettlementApi } from "./Api";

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

export const fetchAllPaymentRequestSettlements = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestSettlementApi().fetchAll(request);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_ALL_PAYMENT_REQUEST_SETTLEMENT,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashPaymentRequestSettlements = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestSettlementApi().fetchTrash(request);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUEST_SETTLEMENTS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchPaymentRequestSettlement = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestSettlementApi().fetchPaymentRequestSettlement();
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_PAYMENT_REQUEST_SETTLEMENT,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestSettlementApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_TRASH_PAYMENT_REQUEST_SETTLEMENT_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createPaymentRequestSettlement = (
  data: PAYMENT_REQUEST_SETTLEMENT,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestSettlementApi().create(data);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.CREATE_PAYMENT_REQUEST_SETTLEMENT,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updatePaymentRequestSettlement = (
  id: string,
  data: Partial<PAYMENT_REQUEST_SETTLEMENT>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestSettlementApi().update(id, data);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.UPDATE_PAYMENT_REQUEST_SETTLEMENT,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deletePaymentRequestSettlement = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestSettlementApi().delete(id);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.DELETE_PAYMENT_REQUEST_SETTLEMENT,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchPaymentRequestSettlementById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentRequestSettlementApi().fetchById(id);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.FETCH_BY_ID_PAYMENT_REQUEST_SETTLEMENT,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeletePaymentRequestSettlements = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestSettlementApi().multiSoftDelete(ids);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.MULTISOFT_DELETE_PAYMENT_REQUEST_SETTLEMENT,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeletePaymentRequestSettlements = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestSettlementApi().multiHardDelete(ids);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.MULTIHARD_DELETE_PAYMENT_REQUEST_SETTLEMENT,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverPaymentRequestSettlements = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestSettlementApi().multiRecovery(ids);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.MULTI_RECOVER_PAYMENT_REQUEST_SETTLEMENT,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverPaymentRequestSettlement = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestSettlementApi().singleRecovery(id);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SINGLE_RECOVER_PAYMENT_REQUEST_SETTLEMENT,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeletePaymentRequestSettlement = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_REQUEST_SETTLEMENT>) => {
  try {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentRequestSettlementApi().singleHardDelete(id);
    dispatch({
      type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENT_REQUEST_SETTLEMENT,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_REQUEST_SETTLEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const paymentRequestSettlementActions = {
  fetchAll: fetchAllPaymentRequestSettlements,
  fetchTrash: fetchTrashPaymentRequestSettlements,
  fetch: fetchPaymentRequestSettlement,
  create: createPaymentRequestSettlement,
  update: updatePaymentRequestSettlement,
  delete: deletePaymentRequestSettlement,
  fetchById: fetchPaymentRequestSettlementById,
  multiSoftDelete: multiSoftDeletePaymentRequestSettlements,
  multiHardDelete: multiHardDeletePaymentRequestSettlements,
  multiRecover: multiRecoverPaymentRequestSettlements,
  singleRecover: singleRecoverPaymentRequestSettlement,
  singleHardDelete: singleHardDeletePaymentRequestSettlement,
};