import { Dispatch } from "redux";
import { TRANSPORT_PERFORMA_ACTION_TYPES } from "../actiontypes";
import { ACTION_TRANSPORT_PERFORMA, TRANSPORT_PERFORMA } from "../actions/actionTransportPerforma";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { transportPerformaApi } from "./Api";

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

export const fetchAllTransportPerformas = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await transportPerformaApi().fetchAll(request);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_ALL_TRANSPORT_PERFORMA,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashTransportPerformas = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await transportPerformaApi().fetchTrash(request);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_TRASH_TRANSPORT_PERFORMAS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTransportPerforma = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await transportPerformaApi().fetchTransportPerforma();
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_TRANSPORT_PERFORMA,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await transportPerformaApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_TRASH_TRANSPORT_PERFORMA_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createTransportPerforma = (
  data: TRANSPORT_PERFORMA,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await transportPerformaApi().create(data);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.CREATE_TRANSPORT_PERFORMA,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateTransportPerforma = (
  id: string,
  data: Partial<TRANSPORT_PERFORMA>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await transportPerformaApi().update(id, data);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.UPDATE_TRANSPORT_PERFORMA,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteTransportPerforma = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await transportPerformaApi().delete(id);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.DELETE_TRANSPORT_PERFORMA,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTransportPerformaById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await transportPerformaApi().fetchById(id);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.FETCH_BY_ID_TRANSPORT_PERFORMA,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteTransportPerformas = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await transportPerformaApi().multiSoftDelete(ids);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.MULTISOFT_DELETE_TRANSPORT_PERFORMA,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteTransportPerformas = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await transportPerformaApi().multiHardDelete(ids);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.MULTIHARD_DELETE_TRANSPORT_PERFORMA,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverTransportPerformas = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await transportPerformaApi().multiRecovery(ids);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.MULTI_RECOVER_TRANSPORT_PERFORMA,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverTransportPerforma = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await transportPerformaApi().singleRecovery(id);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.SINGLE_RECOVER_TRANSPORT_PERFORMA,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteTransportPerforma = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TRANSPORT_PERFORMA>) => {
  try {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: true });
    await transportPerformaApi().singleHardDelete(id);
    dispatch({
      type: TRANSPORT_PERFORMA_ACTION_TYPES.SINGLE_HARD_DELETE_TRANSPORT_PERFORMA,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TRANSPORT_PERFORMA_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const transportPerformaActions = {
  fetchAll: fetchAllTransportPerformas,
  fetchTrash: fetchTrashTransportPerformas,
  fetch: fetchTransportPerforma,
  create: createTransportPerforma,
  update: updateTransportPerforma,
  delete: deleteTransportPerforma,
  fetchById: fetchTransportPerformaById,
  multiSoftDelete: multiSoftDeleteTransportPerformas,
  multiHardDelete: multiHardDeleteTransportPerformas,
  multiRecover: multiRecoverTransportPerformas,
  singleRecover: singleRecoverTransportPerforma,
  singleHardDelete: singleHardDeleteTransportPerforma,
};
