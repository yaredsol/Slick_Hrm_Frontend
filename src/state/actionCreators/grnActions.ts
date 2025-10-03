import { Dispatch } from "redux";
import { GRN_ACTION_TYPES } from "../actiontypes";
import { ACTION_GRN, GRN } from "../actions/actionGRN";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { grnApi } from "./Api";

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

export const fetchAllGRNs = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await grnApi().fetchAll(request);
    dispatch({
      type: GRN_ACTION_TYPES.FETCH_ALL_GRN,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashGRNs = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await grnApi().fetchTrash(request);
    dispatch({
      type: GRN_ACTION_TYPES.FETCH_TRASH_GRNS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchGRN = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await grnApi().fetchGrnList();
    dispatch({
      type: GRN_ACTION_TYPES.FETCH_GRN,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await grnApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: GRN_ACTION_TYPES.FETCH_TRASH_GRN_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createGRN = (
  data: FormData,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await grnApi().create(data);
    dispatch({
      type: GRN_ACTION_TYPES.CREATE_GRN,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateGRN = (
  id: string,
  data: FormData,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await grnApi().update(id, data);
    dispatch({
      type: GRN_ACTION_TYPES.UPDATE_GRN,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteGRN = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    await grnApi().delete(id);
    dispatch({
      type: GRN_ACTION_TYPES.DELETE_GRN,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchGRNById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await grnApi().fetchById(id);
    dispatch({
      type: GRN_ACTION_TYPES.FETCH_BY_ID_GRN,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteGRNs = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    await grnApi().multiSoftDelete(ids);
    dispatch({
      type: GRN_ACTION_TYPES.MULTISOFT_DELETE_GRN,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteGRNs = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    await grnApi().multiHardDelete(ids);
    dispatch({
      type: GRN_ACTION_TYPES.MULTIHARD_DELETE_GRN,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverGRNs = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    await grnApi().multiRecovery(ids);
    dispatch({
      type: GRN_ACTION_TYPES.MULTI_RECOVER_GRN,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverGRN = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    await grnApi().singleRecovery(id);
    dispatch({
      type: GRN_ACTION_TYPES.SINGLE_RECOVER_GRN,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteGRN = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });
    await grnApi().singleHardDelete(id);
    dispatch({
      type: GRN_ACTION_TYPES.SINGLE_HARD_DELETE_GRN,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchAvailableGRNItems = (
  carId: string,
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });

    const response = await grnApi().fetchAvailableItems(carId);

    dispatch({
      type: GRN_ACTION_TYPES.FETCH_AVAILABLE_GRN_ITEMS,
      payload: response.data,
    });

    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchAvailableGRNItemsOnly = (
  carId: string,
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_GRN>) => {
  try {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: true });

    const response = await grnApi().fetchAvailableItemsOnly(carId);

    dispatch({
      type: GRN_ACTION_TYPES.FETCH_AVAILABLE_GRN_ITEMS,
      payload: response.data,
    });

    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: GRN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: GRN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const grnActions = {
  fetchAll: fetchAllGRNs,
  fetchTrash: fetchTrashGRNs,
  fetchGRNItems:fetchAvailableGRNItems,
  fetchGRNItemsOnly:fetchAvailableGRNItemsOnly,
  fetch: fetchGRN,
  create: createGRN,
  update: updateGRN,
  delete: deleteGRN,
  fetchById: fetchGRNById,
  multiSoftDelete: multiSoftDeleteGRNs,
  multiHardDelete: multiHardDeleteGRNs,
  multiRecover: multiRecoverGRNs,
  singleRecover: singleRecoverGRN,
  singleHardDelete: singleHardDeleteGRN,
  
};