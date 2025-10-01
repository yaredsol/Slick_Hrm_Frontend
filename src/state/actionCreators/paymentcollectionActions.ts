import { Dispatch } from "redux";
import { PAYMENT_COLLECTION_ACTION_TYPES } from "../actiontypes";
import { ACTION_PAYMENT_COLLECTION, PAYMENT_COLLECTION } from "../actions/actionPaymentCollection";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { paymentCollectionApi } from "./Api";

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

export const fetchAllPaymentCollections = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentCollectionApi().fetchAll();
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.FETCH_ALL_PAYMENT_COLLECTION,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashPaymentCollections = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentCollectionApi().fetchTrash(request);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.FETCH_TRASH_PAYMENT_COLLECTIONS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchPaymentCollection = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback,
  
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentCollectionApi().fetchPaymentCollection(request);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.FETCH_PAYMENT_COLLECTION,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentCollectionApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.FETCH_TRASH_PAYMENT_COLLECTION_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createPaymentCollection = (
  data: FormData,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentCollectionApi().create(data);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.CREATE_PAYMENT_COLLECTION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updatePaymentCollection = (
  id: string,
  data: FormData,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentCollectionApi().update(id, data);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.UPDATE_PAYMENT_COLLECTION,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deletePaymentCollection = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentCollectionApi().delete(id);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.DELETE_PAYMENT_COLLECTION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentCollectionApi().fetchById(id);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_ID_PAYMENT_COLLECTION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchByTransportPerforma = (
  transportPerformaId: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentCollectionApi().fetchByTransportPerforma(transportPerformaId);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_TRANSPORT_PERFORMA,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const fetchByCarSales = (
  carSalesId: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentCollectionApi().fetchByCarSales(carSalesId);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_CAR_SALES,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchByCarPerforma = (
  carPerformaId: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await paymentCollectionApi().fetchByCarPerforma(carPerformaId);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.FETCH_BY_CAR_PERFORMA,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};


export const multiSoftDeletePaymentCollections = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentCollectionApi().multiSoftDelete(ids);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.MULTISOFT_DELETE_PAYMENT_COLLECTION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeletePaymentCollections = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentCollectionApi().multiHardDelete(ids);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.MULTIHARD_DELETE_PAYMENT_COLLECTION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverPaymentCollections = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentCollectionApi().multiRecovery(ids);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.MULTI_RECOVER_PAYMENT_COLLECTION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverPaymentCollection = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentCollectionApi().singleRecovery(id);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.SINGLE_RECOVER_PAYMENT_COLLECTION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeletePaymentCollection = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PAYMENT_COLLECTION>) => {
  try {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: true });
    await paymentCollectionApi().singleHardDelete(id);
    dispatch({
      type: PAYMENT_COLLECTION_ACTION_TYPES.SINGLE_HARD_DELETE_PAYMENT_COLLECTION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PAYMENT_COLLECTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};


export const paymentCollectionActions = {
  fetchAll: fetchAllPaymentCollections,
  fetchTrash: fetchTrashPaymentCollections,
  fetch: fetchPaymentCollection,
  create: createPaymentCollection,
  update: updatePaymentCollection,
  delete: deletePaymentCollection,
  fetchById: fetchById,
  // Add foreign key actions
  fetchByTransportPerforma: fetchByTransportPerforma,
  fetchByCarSales: fetchByCarSales,
  fetchByCarPerforma: fetchByCarPerforma,
  multiSoftDelete: multiSoftDeletePaymentCollections,
  multiHardDelete: multiHardDeletePaymentCollections,
  multiRecover: multiRecoverPaymentCollections,
  singleRecover: singleRecoverPaymentCollection,
  singleHardDelete: singleHardDeletePaymentCollection,
};