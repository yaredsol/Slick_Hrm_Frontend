import { Dispatch } from "redux";
import { CARSALE_ACTION_TYPES } from "../actiontypes";
import { ACTION_CARSALE, CAR_SALE } from "../actions/actionCarsale";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { carsaleApi } from "./Api"; 

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

// Fetch all carsales
export const fetchAllCarsales = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carsaleApi().fetchAll(request);
    dispatch({
      type: CARSALE_ACTION_TYPES.FETCH_ALL_CARSALES,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Fetch trash carsales
export const fetchTrashCarsales = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carsaleApi().fetchTrash(request);
    dispatch({
      type: CARSALE_ACTION_TYPES.FETCH_TRASH_CARSALES,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Fetch a single carsale (if needed)
export const fetchCarsale = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carsaleApi().fetchCarsale();
    dispatch({
      type: CARSALE_ACTION_TYPES.FETCH_CARSALE,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Fetch trash count
export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carsaleApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: CARSALE_ACTION_TYPES.FETCH_TRASH_CARSALE_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Create a carsale
export const createCarsale = (
  data: CAR_SALE,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carsaleApi().create(data);
    dispatch({
      type: CARSALE_ACTION_TYPES.CREATE_CARSALE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Update a carsale
export const updateCarsale = (
  id: string,
  data: Partial<CAR_SALE>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carsaleApi().update(id, data);
    dispatch({
      type: CARSALE_ACTION_TYPES.UPDATE_CARSALE,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Delete a carsale (soft delete)
export const deleteCarsale = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    await carsaleApi().delete(id);
    dispatch({
      type: CARSALE_ACTION_TYPES.DELETE_CARSALE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Fetch carsale by ID
export const fetchCarsaleById = (
  id: string,
  onSuccess: (data: CAR_SALE) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carsaleApi().fetchById(id);
    dispatch({
      type: CARSALE_ACTION_TYPES.FETCH_BY_ID_CARSALE,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Multi soft delete
export const multiSoftDeleteCarsales = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    await carsaleApi().multiSoftDelete(ids);
    dispatch({
      type: CARSALE_ACTION_TYPES.MULTISOFT_DELETE_CARSALE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Multi hard delete
export const multiHardDeleteCarsales = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    await carsaleApi().multiHardDelete(ids);
    dispatch({
      type: CARSALE_ACTION_TYPES.MULTIHARD_DELETE_CARSALE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Multi recover
export const multiRecoverCarsales = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    await carsaleApi().multiRecovery(ids);
    dispatch({
      type: CARSALE_ACTION_TYPES.MULTI_RECOVER_CARSALE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Single recover
export const singleRecoverCarsale = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    await carsaleApi().singleRecovery(id);
    dispatch({
      type: CARSALE_ACTION_TYPES.SINGLE_RECOVER_CARSALE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Single hard delete
export const singleHardDeleteCarsale = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARSALE>) => {
  try {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: true });
    await carsaleApi().singleHardDelete(id);
    dispatch({
      type: CARSALE_ACTION_TYPES.SINGLE_HARD_DELETE_CARSALE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARSALE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARSALE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Export all actions as an object
export const carsaleActions = {
  fetchAll: fetchAllCarsales,
  fetchTrash: fetchTrashCarsales,
  fetch: fetchCarsale,
  create: createCarsale,
  update: updateCarsale,
  delete: deleteCarsale,
  fetchById: fetchCarsaleById,
  multiSoftDelete: multiSoftDeleteCarsales,
  multiHardDelete: multiHardDeleteCarsales,
  multiRecover: multiRecoverCarsales,
  singleRecover: singleRecoverCarsale,
  singleHardDelete: singleHardDeleteCarsale,
};