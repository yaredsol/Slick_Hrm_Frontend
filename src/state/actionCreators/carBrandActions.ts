import { Dispatch } from "redux";
import { CARBRAND_ACTION_TYPES } from "../actiontypes";
import { ACTION_CARBRAND, CARBRAND } from "../actions/actionCarBrand";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { carBrandApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

export const fetchAllCarBrands = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBrandApi().fetchAll(request);
    dispatch({
      type: CARBRAND_ACTION_TYPES.FETCH_ALL_CARBRAND,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCarBrands = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBrandApi().fetchTrash(request);
    dispatch({
      type: CARBRAND_ACTION_TYPES.FETCH_TRASH_CARBRAND,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarBrand = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBrandApi().fetchCarBrand();
    dispatch({
      type: CARBRAND_ACTION_TYPES.FETCH_CARBRAND,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBrandApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: CARBRAND_ACTION_TYPES.FETCH_TRASH_CARBRAND_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCarBrand = (
  data: CARBRAND,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBrandApi().create(data);
    dispatch({
      type: CARBRAND_ACTION_TYPES.CREATE_CARBRAND,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCarBrand = (
  id: string,
  data: Partial<CARBRAND>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBrandApi().update(id, data);
    dispatch({
      type: CARBRAND_ACTION_TYPES.UPDATE_CARBRAND,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCarBrand = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    await carBrandApi().delete(id);
    dispatch({
      type: CARBRAND_ACTION_TYPES.DELETE_CARBRAND,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarBrandById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBrandApi().fetchById(id);
    dispatch({
      type: CARBRAND_ACTION_TYPES.FETCH_BY_ID_CARBRAND,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCarBrands = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    await carBrandApi().multiSoftDelete(ids);
    dispatch({
      type: CARBRAND_ACTION_TYPES.MULTISOFT_DELETE_CARBRAND,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCarBrands = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    await carBrandApi().multiHardDelete(ids);
    dispatch({
      type: CARBRAND_ACTION_TYPES.MULTIHARD_DELETE_CARBRAND,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCarBrands = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    await carBrandApi().multiRecovery(ids);
    dispatch({
      type: CARBRAND_ACTION_TYPES.MULTI_RECOVER_CARBRAND,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCarBrand = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    await carBrandApi().singleRecovery(id);
    dispatch({
      type: CARBRAND_ACTION_TYPES.SINGLE_RECOVER_CARBRAND,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCarBrand = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBRAND>) => {
  try {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: true });
    await carBrandApi().singleHardDelete(id);
    dispatch({
      type: CARBRAND_ACTION_TYPES.SINGLE_HARD_DELETE_CARBRAND,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBRAND_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const carBrandActions = {
  fetchAll: fetchAllCarBrands,
  fetchTrash: fetchTrashCarBrands,
  fetch: fetchCarBrand,
  create: createCarBrand,
  update: updateCarBrand,
  delete: deleteCarBrand,
  fetchById: fetchCarBrandById,
  multiSoftDelete: multiSoftDeleteCarBrands,
  multiHardDelete: multiHardDeleteCarBrands,
  multiRecover: multiRecoverCarBrands,
  singleRecover: singleRecoverCarBrand,
  singleHardDelete: singleHardDeleteCarBrand,
};
