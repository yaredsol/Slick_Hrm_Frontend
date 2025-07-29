import { Dispatch } from "redux";
import { FUELTYPE_ACTION_TYPES } from "../actiontypes";
import { ACTION_FUELTYPE, FUELTYPE } from "../actions/actionFuelType";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { fuelTypeApi } from "./Api";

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

export const fetchAllFuelTypes = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await fuelTypeApi().fetchAll(request);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.FETCH_ALL_FUELTYPE,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashFuelTypes = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await fuelTypeApi().fetchTrash(request);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.FETCH_TRASH_FUELTYPE,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchFuelType = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await fuelTypeApi().fetchFuelType();
    dispatch({
      type: FUELTYPE_ACTION_TYPES.FETCH_FUELTYPE,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchFuelTypeCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await fuelTypeApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: FUELTYPE_ACTION_TYPES.FETCH_TRASH_FUELTYPE_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createFuelType = (
  data: FUELTYPE,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await fuelTypeApi().create(data);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.CREATE_FUELTYPE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateFuelType = (
  id: string,
  data: Partial<FUELTYPE>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await fuelTypeApi().update(id, data);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.UPDATE_FUELTYPE,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteFuelType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await fuelTypeApi().delete(id);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.DELETE_FUELTYPE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchFuelTypeById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await fuelTypeApi().fetchById(id);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.FETCH_BY_ID_FUELTYPE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteFuelTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await fuelTypeApi().multiSoftDelete(ids);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.MULTISOFT_DELETE_FUELTYPE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteFuelTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await fuelTypeApi().multiHardDelete(ids);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.MULTIHARD_DELETE_FUELTYPE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverFuelTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await fuelTypeApi().multiRecovery(ids);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.MULTI_RECOVER_FUELTYPE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverFuelType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await fuelTypeApi().singleRecovery(id);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.SINGLE_RECOVER_FUELTYPE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteFuelType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_FUELTYPE>) => {
  try {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await fuelTypeApi().singleHardDelete(id);
    dispatch({
      type: FUELTYPE_ACTION_TYPES.SINGLE_HARD_DELETE_FUELTYPE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: FUELTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fuelTypeActions = {
  fetchAll: fetchAllFuelTypes,
  fetchTrash: fetchTrashFuelTypes,
  fetch: fetchFuelType,
  create: createFuelType,
  update: updateFuelType,
  delete: deleteFuelType,
  fetchById: fetchFuelTypeById,
  multiSoftDelete: multiSoftDeleteFuelTypes,
  multiHardDelete: multiHardDeleteFuelTypes,
  multiRecover: multiRecoverFuelTypes,
  singleRecover: singleRecoverFuelType,
  singleHardDelete: singleHardDeleteFuelType,
};