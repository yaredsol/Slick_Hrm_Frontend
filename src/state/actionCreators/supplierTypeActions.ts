import { Dispatch } from "redux";
import { SUPPLIERTYPE_ACTION_TYPES } from "../actiontypes";
import { ACTION_SUPPLIERTYPE, SUPPLIERTYPE } from "../actions/actionSupplierType";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { supplierTypeApi } from "./Api";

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

export const fetchAllSupplierTypes = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierTypeApi().fetchAll(request);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.FETCH_ALL_SUPPLIERTYPE,
      payload: Array.isArray(response.data)
        ? response.data
        : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashSupplierTypes = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierTypeApi().fetchTrash(request);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.FETCH_TRASH_SUPPLIERTYPE,
      payload: Array.isArray(response.data)
        ? response.data
        : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchSupplierType = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierTypeApi().fetchSupplierType();
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.FETCH_SUPPLIERTYPE,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierTypeApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.FETCH_TRASH_SUPPLIERTYPE_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createSupplierType = (
  data: SUPPLIERTYPE,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierTypeApi().create(data);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.CREATE_SUPPLIERTYPE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateSupplierType = (
  id: string,
  data: Partial<SUPPLIERTYPE>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierTypeApi().update(id, data);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.UPDATE_SUPPLIERTYPE,
      payload: {
        id,
        updatedData: response.data,
      },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteSupplierType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierTypeApi().delete(id);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.DELETE_SUPPLIERTYPE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchSupplierTypeById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await supplierTypeApi().fetchById(id);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.FETCH_BY_ID_SUPPLIERTYPE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteSupplierTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierTypeApi().multiSoftDelete(ids);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.MULTISOFT_DELETE_SUPPLIERTYPE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteSupplierTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierTypeApi().multiHardDelete(ids);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.MULTIHARD_DELETE_SUPPLIERTYPE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverSupplierTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierTypeApi().multiRecovery(ids);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.MULTI_RECOVER_SUPPLIERTYPE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverSupplierType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierTypeApi().singleRecovery(id);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SINGLE_RECOVER_SUPPLIERTYPE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteSupplierType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SUPPLIERTYPE>) => {
  try {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await supplierTypeApi().singleHardDelete(id);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SINGLE_HARD_DELETE_SUPPLIERTYPE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: SUPPLIERTYPE_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({ type: SUPPLIERTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const supplierActions = {
  fetchAll: fetchAllSupplierTypes,
  fetchTrash: fetchTrashSupplierTypes,
  fetch: fetchSupplierType,
  create: createSupplierType,
  update: updateSupplierType,
  delete: deleteSupplierType,
  fetchById: fetchSupplierTypeById,
  multiSoftDelete: multiSoftDeleteSupplierTypes,
  multiHardDelete: multiHardDeleteSupplierTypes,
  multiRecover: multiRecoverSupplierTypes,
  singleRecover: singleRecoverSupplierType,
  singleHardDelete: singleHardDeleteSupplierType,
};
