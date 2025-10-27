import { Dispatch } from "redux";
import { RTGS_ACTION_TYPES } from "../actiontypes";
import { ACTION_RTGS, RTGS } from "../actions/actionRtgs";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { rtgsApi } from "./Api";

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

export const fetchAllRTGS = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rtgsApi().fetchAll(request);
    dispatch({
      type: RTGS_ACTION_TYPES.FETCH_ALL_RTGS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashRTGS = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rtgsApi().fetchTrash(request);
    dispatch({
      type: RTGS_ACTION_TYPES.FETCH_TRASH_RTGS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchRTGS = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rtgsApi().fetchRTGS();
    dispatch({
      type: RTGS_ACTION_TYPES.FETCH_RTGS,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rtgsApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: RTGS_ACTION_TYPES.FETCH_TRASH_RTGS_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createRTGS = (
  data: RTGS,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rtgsApi().create(data);
    dispatch({
      type: RTGS_ACTION_TYPES.CREATE_RTGS,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateRTGS = (
  id: string,
  data: Partial<RTGS>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rtgsApi().update(id, data);
    dispatch({
      type: RTGS_ACTION_TYPES.UPDATE_RTGS,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteRTGS = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    await rtgsApi().delete(id);
    dispatch({
      type: RTGS_ACTION_TYPES.DELETE_RTGS,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchRTGSById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rtgsApi().fetchById(id);
    dispatch({
      type: RTGS_ACTION_TYPES.FETCH_BY_ID_RTGS,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteRTGS = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    await rtgsApi().multiSoftDelete(ids);
    dispatch({
      type: RTGS_ACTION_TYPES.MULTISOFT_DELETE_RTGS,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteRTGS = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    await rtgsApi().multiHardDelete(ids);
    dispatch({
      type: RTGS_ACTION_TYPES.MULTIHARD_DELETE_RTGS,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverRTGS = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    await rtgsApi().multiRecovery(ids);
    dispatch({
      type: RTGS_ACTION_TYPES.MULTI_RECOVER_RTGS,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverRTGS = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    await rtgsApi().singleRecovery(id);
    dispatch({
      type: RTGS_ACTION_TYPES.SINGLE_RECOVER_RTGS,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteRTGS = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_RTGS>) => {
  try {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: true });
    await rtgsApi().singleHardDelete(id);
    dispatch({
      type: RTGS_ACTION_TYPES.SINGLE_HARD_DELETE_RTGS,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: RTGS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: RTGS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const rtgsActions = {
  fetchAll: fetchAllRTGS,
  fetchTrash: fetchTrashRTGS,
  fetch: fetchRTGS,
  create: createRTGS,
  update: updateRTGS,
  delete: deleteRTGS,
  fetchById: fetchRTGSById,
  multiSoftDelete: multiSoftDeleteRTGS,
  multiHardDelete: multiHardDeleteRTGS,
  multiRecover: multiRecoverRTGS,
  singleRecover: singleRecoverRTGS,
  singleHardDelete: singleHardDeleteRTGS,
};