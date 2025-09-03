import { Dispatch } from "redux";
import { CARPERFORMA_ACTION_TYPES } from "../actiontypes";
import { ACTION_CARPERFORMA, CARPERFORMA } from "../actions/actionCarPerforma";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { carperformaApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

export const fetchAllCarPerformas = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carperformaApi().fetchAll(request);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.FETCH_ALL_CARPERFORMA,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCarPerformas = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carperformaApi().fetchTrash(request);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.FETCH_TRASH_CARPERFORMAS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarPerforma = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carperformaApi().fetchCarPerforma();
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.FETCH_CARPERFORMA,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carperformaApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.FETCH_TRASH_CARPERFORMA_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCarPerforma = (
  data: CARPERFORMA,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carperformaApi().create(data);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.CREATE_CARPERFORMA,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const createCarPerformaItemDetail = (
  data: CARPERFORMA,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carperformaApi().create(data);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.CREATE_CARPERFORMA,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCarPerforma = (
  id: string,
  data: Partial<CARPERFORMA>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carperformaApi().update(id, data);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.UPDATE_CARPERFORMA,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCarPerforma = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await carperformaApi().delete(id);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.DELETE_CARPERFORMA,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarPerformaById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carperformaApi().fetchById(id);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.FETCH_BY_ID_CARPERFORMA,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCarPerformas = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await carperformaApi().multiSoftDelete(ids);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.MULTISOFT_DELETE_CARPERFORMA,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCarPerformas = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await carperformaApi().multiHardDelete(ids);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.MULTIHARD_DELETE_CARPERFORMA,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCarPerformas = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await carperformaApi().multiRecovery(ids);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.MULTI_RECOVER_CARPERFORMA,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCarPerforma = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await carperformaApi().singleRecovery(id);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.SINGLE_RECOVER_CARPERFORMA,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCarPerforma = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARPERFORMA>) => {
  try {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await carperformaApi().singleHardDelete(id);
    dispatch({
      type: CARPERFORMA_ACTION_TYPES.SINGLE_HARD_DELETE_CARPERFORMA,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARPERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const carperformaActions = {
  fetchAll: fetchAllCarPerformas,
  fetchTrash: fetchTrashCarPerformas,
  fetch: fetchCarPerforma,
  create: createCarPerforma,
  update: updateCarPerforma,
  delete: deleteCarPerforma,
  fetchById: fetchCarPerformaById,
  multiSoftDelete: multiSoftDeleteCarPerformas,
  multiHardDelete: multiHardDeleteCarPerformas,
  multiRecover: multiRecoverCarPerformas,
  singleRecover: singleRecoverCarPerforma,
  singleHardDelete: singleHardDeleteCarPerforma,
};
