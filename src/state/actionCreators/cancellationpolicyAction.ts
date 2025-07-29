import { Dispatch } from "redux";
import { CANCELLATIONPOLICY_ACTION_TYPES } from "../actiontypes";
import { ACTION_CANCELLATIONPOLICY, CANCELLATIONPOLICY } from "../actions/actionCancellationPolicy";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { cancellationPolicyApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

export const fetchAllCancellationPolicies = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await cancellationPolicyApi().fetchAll(request);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.FETCH_ALL_CANCELLATIONPOLICY,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCancellationPolicies = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await cancellationPolicyApi().fetchTrash(request);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATIONPOLICY,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCancellationPolicy = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await cancellationPolicyApi().fetchCancellationPolicy();
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.FETCH_CANCELLATIONPOLICY,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await cancellationPolicyApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATIONPOLICY_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCancellationPolicy = (
  data: CANCELLATIONPOLICY,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await cancellationPolicyApi().create(data);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.CREATE_CANCELLATIONPOLICY,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCancellationPolicy = (
  id: string,
  data: Partial<CANCELLATIONPOLICY>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await cancellationPolicyApi().update(id, data);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.UPDATE_CANCELLATIONPOLICY,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCancellationPolicy = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await cancellationPolicyApi().delete(id);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.DELETE_CANCELLATIONPOLICY,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCancellationPolicyById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await cancellationPolicyApi().fetchById(id);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.FETCH_BY_ID_CANCELLATIONPOLICY,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCancellationPolicies = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await cancellationPolicyApi().multiSoftDelete(ids);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.MULTISOFT_DELETE_CANCELLATIONPOLICY,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCancellationPolicies = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await cancellationPolicyApi().multiHardDelete(ids);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.MULTIHARD_DELETE_CANCELLATIONPOLICY,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCancellationPolicies = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await cancellationPolicyApi().multiRecovery(ids);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.MULTI_RECOVER_CANCELLATIONPOLICY,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCancellationPolicy = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await cancellationPolicyApi().singleRecovery(id);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.SINGLE_RECOVER_CANCELLATIONPOLICY,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCancellationPolicy = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATIONPOLICY>) => {
  try {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await cancellationPolicyApi().singleHardDelete(id);
    dispatch({
      type: CANCELLATIONPOLICY_ACTION_TYPES.SINGLE_HARD_DELETE_CANCELLATIONPOLICY,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATIONPOLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const cancellationPolicyActions = {
  fetchAll: fetchAllCancellationPolicies,
  fetchTrash: fetchTrashCancellationPolicies,
  fetch: fetchCancellationPolicy,
  create: createCancellationPolicy,
  update: updateCancellationPolicy,
  delete: deleteCancellationPolicy,
  fetchById: fetchCancellationPolicyById,
  multiSoftDelete: multiSoftDeleteCancellationPolicies,
  multiHardDelete: multiHardDeleteCancellationPolicies,
  multiRecover: multiRecoverCancellationPolicies,
  singleRecover: singleRecoverCancellationPolicy,
  singleHardDelete: singleHardDeleteCancellationPolicy,
};
