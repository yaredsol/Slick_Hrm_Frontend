import { Dispatch } from "redux";
import { CANCELLATION_POLICY_ACTION_TYPES } from "../actiontypes";
import { ACTION_CANCELLATION_POLICY, CANCELLATION_POLICY } from "../actions/actionCancellationPolicy";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { CancilationPolicyApi } from "./Api";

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
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await CancilationPolicyApi().fetchAll(request);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.FETCH_ALL_CANCELLATION_POLICIES,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCancellationPolicies = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await CancilationPolicyApi().fetchTrash(request);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATION_POLICIES,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCancellationPolicy = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await CancilationPolicyApi().fetchCancellationPolicy();
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.FETCH_CANCELLATION_POLICY,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await CancilationPolicyApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.FETCH_TRASH_CANCELLATION_POLICY_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCancellationPolicy = (
  data: CANCELLATION_POLICY,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await CancilationPolicyApi().create(data);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.CREATE_CANCELLATION_POLICY,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCancellationPolicy = (
  id: string,
  data: Partial<CANCELLATION_POLICY>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await CancilationPolicyApi().update(id, data);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.UPDATE_CANCELLATION_POLICY,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCancellationPolicy = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await CancilationPolicyApi().delete(id);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.DELETE_CANCELLATION_POLICY,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCancellationPolicyById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await CancilationPolicyApi().fetchById(id);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.FETCH_BY_ID_CANCELLATION_POLICY,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCancellationPolicies = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await CancilationPolicyApi().multiSoftDelete(ids);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.MULTISOFT_DELETE_CANCELLATION_POLICIES,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCancellationPolicies = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await CancilationPolicyApi().multiHardDelete(ids);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.MULTIHARD_DELETE_CANCELLATION_POLICIES,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCancellationPolicies = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await CancilationPolicyApi().multiRecovery(ids);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.MULTI_RECOVER_CANCELLATION_POLICIES,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCancellationPolicy = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await CancilationPolicyApi().singleRecovery(id);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.SINGLE_RECOVER_CANCELLATION_POLICY,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCancellationPolicy = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CANCELLATION_POLICY>) => {
  try {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: true });
    await CancilationPolicyApi().singleHardDelete(id);
    dispatch({
      type: CANCELLATION_POLICY_ACTION_TYPES.SINGLE_HARD_DELETE_CANCELLATION_POLICY,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CANCELLATION_POLICY_ACTION_TYPES.SET_LOADING, payload: false });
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