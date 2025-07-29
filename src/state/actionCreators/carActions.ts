import { Dispatch } from "redux";
import { CAR_ACTION_TYPES } from "../actiontypes";
import { ACTION_CAR, CAR } from "../actions/actionCar";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { carApi } from "./Api";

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

export const fetchAllCars = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carApi().fetchAll(request);
    dispatch({
      type: CAR_ACTION_TYPES.FETCH_ALL_CAR,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCars = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carApi().fetchTrash(request);
    dispatch({
      type: CAR_ACTION_TYPES.FETCH_TRASH_CARS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCar = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carApi().fetchCar();
    dispatch({
      type: CAR_ACTION_TYPES.FETCH_CAR,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: CAR_ACTION_TYPES.FETCH_TRASH_CAR_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCar = (
  data: CAR,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carApi().create(data);
    dispatch({
      type: CAR_ACTION_TYPES.CREATE_CAR,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCar = (
  id: string,
  data: Partial<CAR>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carApi().update(id, data);
    dispatch({
      type: CAR_ACTION_TYPES.UPDATE_CAR,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCar = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    await carApi().delete(id);
    dispatch({
      type: CAR_ACTION_TYPES.DELETE_CAR,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carApi().fetchById(id);
    dispatch({
      type: CAR_ACTION_TYPES.FETCH_BY_ID_CAR,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCars = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    await carApi().multiSoftDelete(ids);
    dispatch({
      type: CAR_ACTION_TYPES.MULTISOFT_DELETE_CAR,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCars = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    await carApi().multiHardDelete(ids);
    dispatch({
      type: CAR_ACTION_TYPES.MULTIHARD_DELETE_CAR,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCars = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    await carApi().multiRecovery(ids);
    dispatch({
      type: CAR_ACTION_TYPES.MULTI_RECOVER_CAR,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCar = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    await carApi().singleRecovery(id);
    dispatch({
      type: CAR_ACTION_TYPES.SINGLE_RECOVER_CAR,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCar = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAR>) => {
  try {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: true });
    await carApi().singleHardDelete(id);
    dispatch({
      type: CAR_ACTION_TYPES.SINGLE_HARD_DELETE_CAR,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const carActions = {
  fetchAll: fetchAllCars,
  fetchTrash: fetchTrashCars,
  fetch: fetchCar,
  create: createCar,
  update: updateCar,
  delete: deleteCar,
  fetchById: fetchCarById,
  multiSoftDelete: multiSoftDeleteCars,
  multiHardDelete: multiHardDeleteCars,
  multiRecover: multiRecoverCars,
  singleRecover: singleRecoverCar,
  singleHardDelete: singleHardDeleteCar,
};
