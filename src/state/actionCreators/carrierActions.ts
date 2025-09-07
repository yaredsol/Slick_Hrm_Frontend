import { Dispatch } from "redux";
// We'll assume you create these for Carrier
import { CARRIER_ACTION_TYPES } from "../actiontypes";
import { ACTION_CARRIER, CARRIER } from "../actions/actionCarrier";
import { CollectionQuery } from "../../shared/models/collection-query.model";
// We'll assume you have a carrierApi similar to branchApi
import { carrierApi } from "./Api";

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

export const fetchAllCarriers = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carrierApi().fetchAll(request);
    dispatch({
      type: CARRIER_ACTION_TYPES.FETCH_ALL_CARRIER,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCarriers = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carrierApi().fetchTrash(request);
    dispatch({
      type: CARRIER_ACTION_TYPES.FETCH_TRASH_CARRIERS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarrier = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carrierApi().fetchCarrier();
    dispatch({
      type: CARRIER_ACTION_TYPES.FETCH_CARRIER,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carrierApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: CARRIER_ACTION_TYPES.FETCH_TRASH_CARRIER_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCarrier = (
  data: CARRIER,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carrierApi().create(data);
    dispatch({
      type: CARRIER_ACTION_TYPES.CREATE_CARRIER,
  payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCarrier = (
  id: string,
  data: Partial<CARRIER>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carrierApi().update(id, data);
    dispatch({
      type: CARRIER_ACTION_TYPES.UPDATE_CARRIER,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCarrier = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    await carrierApi().delete(id);
    dispatch({
      type: CARRIER_ACTION_TYPES.DELETE_CARRIER,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCarrierById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await carrierApi().fetchById(id);
    dispatch({
      type: CARRIER_ACTION_TYPES.FETCH_BY_ID_CARRIER,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCarriers = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    await carrierApi().multiSoftDelete(ids);
    dispatch({
      type: CARRIER_ACTION_TYPES.MULTISOFT_DELETE_CARRIER,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCarriers = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    await carrierApi().multiHardDelete(ids);
    dispatch({
      type: CARRIER_ACTION_TYPES.MULTIHARD_DELETE_CARRIER,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCarriers = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    await carrierApi().multiRecovery(ids);
    dispatch({
      type: CARRIER_ACTION_TYPES.MULTI_RECOVER_CARRIER,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCarrier = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    await carrierApi().singleRecovery(id);
    dispatch({
      type: CARRIER_ACTION_TYPES.SINGLE_RECOVER_CARRIER,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCarrier = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CARRIER>) => {
  try {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: true });
    await carrierApi().singleHardDelete(id);
    dispatch({
      type: CARRIER_ACTION_TYPES.SINGLE_HARD_DELETE_CARRIER,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CARRIER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CARRIER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const carrierActions = {
  fetchAll: fetchAllCarriers,
  fetchTrash: fetchTrashCarriers,
  fetch: fetchCarrier,
  create: createCarrier,
  update: updateCarrier,
  delete: deleteCarrier,
  fetchById: fetchCarrierById,
  multiSoftDelete: multiSoftDeleteCarriers,
  multiHardDelete: multiHardDeleteCarriers,
  multiRecover: multiRecoverCarriers,
  singleRecover: singleRecoverCarrier,
  singleHardDelete: singleHardDeleteCarrier,
};