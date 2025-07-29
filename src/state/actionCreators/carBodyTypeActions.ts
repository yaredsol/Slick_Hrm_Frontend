import { Dispatch } from "redux";
import { CARBODYTYPE_ACTION_TYPES } from "../actiontypes";
import { ACTION_CARBODYTYPE, CARBODYTYPE } from "../actions/actionCarBodyType";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { carBodyTypeApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

export const fetchAllCarBodyTypes = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBodyTypeApi().fetchAll(request);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.FETCH_ALL_CARBODYTYPE,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCarBodyTypes = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBodyTypeApi().fetchTrash(request);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.FETCH_TRASH_CARBODYTYPES,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarBodyType = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBodyTypeApi().fetchCarBodyType();
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.FETCH_CARBODYTYPE,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBodyTypeApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.FETCH_TRASH_CARBODYTYPE_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCarBodyType = (
  data: CARBODYTYPE,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBodyTypeApi().create(data);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.CREATE_CARBODYTYPE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCarBodyType = (
  id: string,
  data: Partial<CARBODYTYPE>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBodyTypeApi().update(id, data);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.UPDATE_CARBODYTYPE,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCarBodyType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carBodyTypeApi().delete(id);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.DELETE_CARBODYTYPE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarBodyTypeById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carBodyTypeApi().fetchById(id);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.FETCH_BY_ID_CARBODYTYPE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCarBodyTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carBodyTypeApi().multiSoftDelete(ids);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.MULTISOFT_DELETE_CARBODYTYPE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCarBodyTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carBodyTypeApi().multiHardDelete(ids);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.MULTIHARD_DELETE_CARBODYTYPE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCarBodyTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carBodyTypeApi().multiRecovery(ids);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.MULTI_RECOVER_CARBODYTYPE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCarBodyType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carBodyTypeApi().singleRecovery(id);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.SINGLE_RECOVER_CARBODYTYPE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCarBodyType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARBODYTYPE>) => {
  try {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carBodyTypeApi().singleHardDelete(id);
    dispatch({
      type: CARBODYTYPE_ACTION_TYPES.SINGLE_HARD_DELETE_CARBODYTYPE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARBODYTYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const carBodyTypeActions = {
  fetchAll: fetchAllCarBodyTypes,
  fetchTrash: fetchTrashCarBodyTypes,
  fetch: fetchCarBodyType,
  create: createCarBodyType,
  update: updateCarBodyType,
  delete: deleteCarBodyType,
  fetchById: fetchCarBodyTypeById,
  multiSoftDelete: multiSoftDeleteCarBodyTypes,
  multiHardDelete: multiHardDeleteCarBodyTypes,
  multiRecover: multiRecoverCarBodyTypes,
  singleRecover: singleRecoverCarBodyType,
  singleHardDelete: singleHardDeleteCarBodyType,
};
