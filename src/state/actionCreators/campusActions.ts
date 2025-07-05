import { Dispatch } from "redux";
import { CAMPUS_ACTION_TYPES } from "../actiontypes";
import { ACTION_CAMPUS, CAMPUS } from "../actions/actionCampus";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { campusApi } from "./Api";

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

export const fetchAllCampuses = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await campusApi().fetchAll(request);
    dispatch({
      type: CAMPUS_ACTION_TYPES.FETCH_ALL_CAMPUS,
      payload: Array.isArray(response.data) ? response.data : response.data.items, // Handle both cases
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCampuses = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await campusApi().fetchTrashCampus(request);
    dispatch({
      type: CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUSES,
      payload: Array.isArray(response.data) ? response.data : response.data.items, // Handle both cases
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCampus = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await campusApi().fetchCampus();
    dispatch({
      type: CAMPUS_ACTION_TYPES.FETCH_CAMPUS,
      payload: response.data, // Direct response for simple endpoint
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    
    const response = await campusApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    
    dispatch({
      type: CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUS_COUNT,
      payload: data.count, // Pass just the number
    });  
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const createCampus = (
  data: CAMPUS,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await campusApi().create(data);
    dispatch({
      type: CAMPUS_ACTION_TYPES.CREATE_CAMPUS,
      payload: response.data, // Direct response for create endpoint
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCampus = (
  id: string,
  data: Partial<CAMPUS>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await campusApi().update(id, data);
    dispatch({
      type: CAMPUS_ACTION_TYPES.UPDATE_CAMPUS,
      payload: { id, updatedData: response.data }, // Using response data
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCampus = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    await campusApi().delete(id);
    dispatch({
      type: CAMPUS_ACTION_TYPES.DELETE_CAMPUS,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCampusById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await campusApi().fetchById(id);
    dispatch({
      type: CAMPUS_ACTION_TYPES.FETCH_BY_ID_CAMPUS,
      payload: response.data, // Direct response for single item
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCampuses = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    await campusApi().multiSoftDelete(ids);
    dispatch({
      type: CAMPUS_ACTION_TYPES.MULTISOFT_DELETE_CAMPUS,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCampuses = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    await campusApi().multiHardDelete(ids);
    dispatch({
      type: CAMPUS_ACTION_TYPES.MULTIHARD_DELETE_CAMPUS,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCampuses = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    await campusApi().multiRecovery(ids);
    dispatch({
      type: CAMPUS_ACTION_TYPES.MULTI_RECOVER_CAMPUS,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCampus = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    await campusApi().singleRecovery(id);
    dispatch({
      type: CAMPUS_ACTION_TYPES.SINGLE_RECOVER_CAMPUS,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const singleHardDeleteCampus = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CAMPUS>) => {
  try {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: true });
    await campusApi().singleHardDelete(id);
    dispatch({
      type: CAMPUS_ACTION_TYPES.SINGLE_HARD_DELETE_CAMPUS,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CAMPUS_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const campusActions = {
  fetchAll: fetchAllCampuses,
  fetchTrash: fetchTrashCampuses,
  fetch: fetchCampus,
  create: createCampus,
  update: updateCampus,
  delete: deleteCampus,
  fetchById: fetchCampusById,
  multiSoftDelete: multiSoftDeleteCampuses,
  multiHardDelete: multiHardDeleteCampuses,
  multiRecover: multiRecoverCampuses,
  singleRecover: singleRecoverCampus,
  singleHardDelete: singleHardDeleteCampus,
};