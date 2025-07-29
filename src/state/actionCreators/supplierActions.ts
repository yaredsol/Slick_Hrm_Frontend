import { Dispatch } from "redux";
import { SUPPLIER_ACTION_TYPES } from "../actiontypes";
import { ACTION_SUPPLIER, SUPPLIER } from "../actions/actionSupplier";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { supplierApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message ||
  err?.response?.data ||
  err.message ||
  "An unknown error occurred";

export const fetchAllSuppliers = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierApi().fetchAll(request);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.FETCH_ALL_SUPPLIER,
      payload: Array.isArray(response.data)
        ? response.data
        : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashSuppliers = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierApi().fetchTrash(request);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.FETCH_TRASH_SUPPLIER,
      payload: Array.isArray(response.data)
        ? response.data
        : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchSupplier = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierApi().fetchSupplier();
    dispatch({
      type: SUPPLIER_ACTION_TYPES.FETCH_SUPPLIER,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: SUPPLIER_ACTION_TYPES.FETCH_TRASH_SUPPLIER_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createSupplier = (
  data: SUPPLIER,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierApi().create(data);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.CREATE_SUPPLIER,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateSupplier = (
  id: string,
  data: Partial<SUPPLIER>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierApi().update(id, data);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.UPDATE_SUPPLIER,
      payload: {
        id,
        updatedData: response.data,
      },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteSupplier = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierApi().delete(id);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.DELETE_SUPPLIER,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchSupplierById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierApi().fetchById(id);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.FETCH_BY_ID_SUPPLIER,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteSuppliers = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierApi().multiSoftDelete(ids);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.MULTISOFT_DELETE_SUPPLIER,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteSuppliers = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierApi().multiHardDelete(ids);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.MULTIHARD_DELETE_SUPPLIER,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverSuppliers = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierApi().multiRecovery(ids);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.MULTI_RECOVER_SUPPLIER,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverSupplier = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierApi().singleRecovery(id);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SINGLE_RECOVER_SUPPLIER,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteSupplier = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIER>) => {
  try {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierApi().singleHardDelete(id);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SINGLE_HARD_DELETE_SUPPLIER,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIER_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const supplierActions = {
  fetchAll: fetchAllSuppliers,
  fetchTrash: fetchTrashSuppliers,
  fetch: fetchSupplier,
  create: createSupplier,
  update: updateSupplier,
  delete: deleteSupplier,
  fetchById: fetchSupplierById,
  multiSoftDelete: multiSoftDeleteSuppliers,
  multiHardDelete: multiHardDeleteSuppliers,
  multiRecover: multiRecoverSuppliers,
  singleRecover: singleRecoverSupplier,
  singleHardDelete: singleHardDeleteSupplier,
};
