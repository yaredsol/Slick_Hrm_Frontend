import { Dispatch } from "redux";
import { BUSINESSGROUP_ACTION_TYPES } from "../actiontypes";
import { ACTION_BUSINESSGROUP, BUSINESSGROUP } from "../actions/actionBusinessGroup";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { businessGroupApi } from "./Api";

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

export const fetchAllBusinessGroups = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await businessGroupApi().fetchAll(request);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.FETCH_ALL_BUSINESSGROUP,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashBusinessGroups = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await businessGroupApi().fetchTrash(request);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.FETCH_TRASH_BUSINESSGROUPS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchBusinessGroup = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await businessGroupApi().fetchBusinessGroup();
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.FETCH_BUSINESSGROUP,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const BusinessGroupTrashCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await businessGroupApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.FETCH_TRASH_BUSINESSGROUP_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createBusinessGroup = (
  data: BUSINESSGROUP,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await businessGroupApi().create(data);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.CREATE_BUSINESSGROUP,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateBusinessGroup = (
  id: string,
  data: Partial<BUSINESSGROUP>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await businessGroupApi().update(id, data);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.UPDATE_BUSINESSGROUP,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteBusinessGroup = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    await businessGroupApi().delete(id);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.DELETE_BUSINESSGROUP,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchBusinessGroupById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await businessGroupApi().fetchById(id);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.FETCH_BY_ID_BUSINESSGROUP,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteBusinessGroups = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    await businessGroupApi().multiSoftDelete(ids);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.MULTISOFT_DELETE_BUSINESSGROUP,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteBusinessGroups = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    await businessGroupApi().multiHardDelete(ids);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.MULTIHARD_DELETE_BUSINESSGROUP,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverBusinessGroups = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    await businessGroupApi().multiRecovery(ids);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.MULTI_RECOVER_BUSINESSGROUP,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverBusinessGroup = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    await businessGroupApi().singleRecovery(id);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.SINGLE_RECOVER_BUSINESSGROUP,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteBusinessGroup = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BUSINESSGROUP>) => {
  try {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: true });
    await businessGroupApi().singleHardDelete(id);
    dispatch({
      type: BUSINESSGROUP_ACTION_TYPES.SINGLE_HARD_DELETE_BUSINESSGROUP,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BUSINESSGROUP_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const businessGroupActions = {
  fetchAll: fetchAllBusinessGroups,
  fetchTrash: fetchTrashBusinessGroups,
  fetch: fetchBusinessGroup,
  create: createBusinessGroup,
  update: updateBusinessGroup,
  delete: deleteBusinessGroup,
  fetchById: fetchBusinessGroupById,
  multiSoftDelete: multiSoftDeleteBusinessGroups,
  multiHardDelete: multiHardDeleteBusinessGroups,
  multiRecover: multiRecoverBusinessGroups,
  singleRecover: singleRecoverBusinessGroup,
  singleHardDelete: singleHardDeleteBusinessGroup,
};