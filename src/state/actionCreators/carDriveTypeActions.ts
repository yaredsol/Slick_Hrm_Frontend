import { Dispatch } from "redux";
import { CARDRIVETYPE_ACTION_TYPES } from "../actiontypes";
import { ACTION_CARDRIVETYPE, CARDRIVETYPE } from "../actions/actionCarDriveType";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { carDriveTypeApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

export const fetchAllCarDriveTypes = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carDriveTypeApi().fetchAll(request);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.FETCH_ALL,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCarDriveTypes = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carDriveTypeApi().fetchTrash(request);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.FETCH_TRASH,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarDriveType = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carDriveTypeApi().fetchCarDriveType();
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.FETCH,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carDriveTypeApi().getTrashCount();
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.FETCH_TRASH_COUNT,
      payload: response.data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCarDriveType = (
  data: CARDRIVETYPE,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carDriveTypeApi().create(data);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.CREATE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCarDriveType = (
  id: string,
  data: Partial<CARDRIVETYPE>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carDriveTypeApi().update(id, data);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.UPDATE,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCarDriveType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carDriveTypeApi().delete(id);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.DELETE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarDriveTypeById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carDriveTypeApi().fetchById(id);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.FETCH_BY_ID,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCarDriveTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carDriveTypeApi().multiSoftDelete(ids);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.MULTI_SOFT_DELETE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCarDriveTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carDriveTypeApi().multiHardDelete(ids);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.MULTI_HARD_DELETE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCarDriveTypes = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carDriveTypeApi().multiRecovery(ids);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.MULTI_RECOVER,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCarDriveType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carDriveTypeApi().singleRecovery(id);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.SINGLE_RECOVER,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCarDriveType = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARDRIVETYPE>) => {
  try {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: true });
    await carDriveTypeApi().singleHardDelete(id);
    dispatch({
      type: CARDRIVETYPE_ACTION_TYPES.SINGLE_HARD_DELETE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARDRIVETYPE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const carDriveTypeActions = {
  fetchAll: fetchAllCarDriveTypes,
  fetchTrash: fetchTrashCarDriveTypes,
  fetch: fetchCarDriveType,
  create: createCarDriveType,
  update: updateCarDriveType,
  delete: deleteCarDriveType,
  fetchById: fetchCarDriveTypeById,
  multiSoftDelete: multiSoftDeleteCarDriveTypes,
  multiHardDelete: multiHardDeleteCarDriveTypes,
  multiRecover: multiRecoverCarDriveTypes,
  singleRecover: singleRecoverCarDriveType,
  singleHardDelete: singleHardDeleteCarDriveType,
};
