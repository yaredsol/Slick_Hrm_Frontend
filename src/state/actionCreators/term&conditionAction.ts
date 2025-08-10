import { Dispatch } from "redux";
import { TERM_AND_CONDITION_ACTION_TYPES } from "../actiontypes";
import { ACTION_TERM_AND_CONDITION, TERM_AND_CONDITION } from "../actions/actionTerm&Condition";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { termAndConditionApi } from "./Api";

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

export const fetchAllTermAndConditions = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await termAndConditionApi().fetchAll(request);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.FETCH_ALL_TERM_AND_CONDITION,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashTermAndConditions = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await termAndConditionApi().fetchTrash(request);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.FETCH_TRASH_TERM_AND_CONDITIONS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTermAndCondition = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await termAndConditionApi().fetchTermAndCondition();
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.FETCH_TERM_AND_CONDITION,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTermAndConditionCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await termAndConditionApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.FETCH_TRASH_TERM_AND_CONDITION_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createTermAndCondition = (
  data: TERM_AND_CONDITION,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await termAndConditionApi().create(data);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.CREATE_TERM_AND_CONDITION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateTermAndCondition = (
  id: string,
  data: Partial<TERM_AND_CONDITION>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await termAndConditionApi().update(id, data);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.UPDATE_TERM_AND_CONDITION,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteTermAndCondition = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    await termAndConditionApi().delete(id);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.DELETE_TERM_AND_CONDITION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTermAndConditionById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await termAndConditionApi().fetchById(id);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.FETCH_BY_ID_TERM_AND_CONDITION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteTermAndConditions = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    await termAndConditionApi().multiSoftDelete(ids);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.MULTISOFT_DELETE_TERM_AND_CONDITION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteTermAndConditions = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    await termAndConditionApi().multiHardDelete(ids);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.MULTIHARD_DELETE_TERM_AND_CONDITION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverTermAndConditions = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    await termAndConditionApi().multiRecovery(ids);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.MULTI_RECOVER_TERM_AND_CONDITION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverTermAndCondition = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    await termAndConditionApi().singleRecovery(id);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.SINGLE_RECOVER_TERM_AND_CONDITION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteTermAndCondition = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TERM_AND_CONDITION>) => {
  try {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: true });
    await termAndConditionApi().singleHardDelete(id);
    dispatch({
      type: TERM_AND_CONDITION_ACTION_TYPES.SINGLE_HARD_DELETE_TERM_AND_CONDITION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TERM_AND_CONDITION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const termAndConditionActions = {
  fetchAll: fetchAllTermAndConditions,
  fetchTrash: fetchTrashTermAndConditions,
  fetch: fetchTermAndCondition,
  fetchCount: fetchTermAndConditionCount,
  create: createTermAndCondition,
  update: updateTermAndCondition,
  delete: deleteTermAndCondition,
  fetchById: fetchTermAndConditionById,
  multiSoftDelete: multiSoftDeleteTermAndConditions,
  multiHardDelete: multiHardDeleteTermAndConditions,
  multiRecover: multiRecoverTermAndConditions,
  singleRecover: singleRecoverTermAndCondition,
  singleHardDelete: singleHardDeleteTermAndCondition,
};