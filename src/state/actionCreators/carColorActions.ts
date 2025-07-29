import { Dispatch } from "redux";
import { CARCOLOR_ACTION_TYPES } from "../actiontypes";
import { ACTION_CARCOLOR, CARCOLOR } from "../actions/actionCarColor";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { carColorApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

export const fetchAllCarColors = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carColorApi().fetchAll(request);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.FETCH_ALL_CARCOLOR,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCarColors = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carColorApi().fetchTrash(request);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.FETCH_TRASH_CARCOLOR,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarColor = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carColorApi().fetchCarColor();
    dispatch({
      type: CARCOLOR_ACTION_TYPES.FETCH_CARCOLOR,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carColorApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: CARCOLOR_ACTION_TYPES.FETCH_TRASH_CARCOLOR_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCarColor = (
  data: CARCOLOR,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carColorApi().create(data);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.CREATE_CARCOLOR,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCarColor = (
  id: string,
  data: Partial<CARCOLOR>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carColorApi().update(id, data);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.UPDATE_CARCOLOR,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCarColor = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    await carColorApi().delete(id);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.DELETE_CARCOLOR,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarColorById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carColorApi().fetchById(id);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.FETCH_BY_ID_CARCOLOR,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCarColors = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    await carColorApi().multiSoftDelete(ids);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.MULTISOFT_DELETE_CARCOLOR,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCarColors = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    await carColorApi().multiHardDelete(ids);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.MULTIHARD_DELETE_CARCOLOR,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCarColors = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    await carColorApi().multiRecovery(ids);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.MULTI_RECOVER_CARCOLOR,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCarColor = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    await carColorApi().singleRecovery(id);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.SINGLE_RECOVER_CARCOLOR,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCarColor = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARCOLOR>) => {
  try {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: true });
    await carColorApi().singleHardDelete(id);
    dispatch({
      type: CARCOLOR_ACTION_TYPES.SINGLE_HARD_DELETE_CARCOLOR,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARCOLOR_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const carColorActions = {
  fetchAll: fetchAllCarColors,
  fetchTrash: fetchTrashCarColors,
  fetch: fetchCarColor,
  create: createCarColor,
  update: updateCarColor,
  delete: deleteCarColor,
  fetchById: fetchCarColorById,
  multiSoftDelete: multiSoftDeleteCarColors,
  multiHardDelete: multiHardDeleteCarColors,
  multiRecover: multiRecoverCarColors,
  singleRecover: singleRecoverCarColor,
  singleHardDelete: singleHardDeleteCarColor,
};
