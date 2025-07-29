import { Dispatch } from "redux";
import { PERMISSION_ACTION_TYPES } from "../actiontypes";
import { ACTION_PERMISSION, PERMISSION } from "../actions/actionPermisson";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { permissionActionApi } from "./Api";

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

export const fetchAllPermissionActions = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_PERMISSION>) => {
  try {
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await permissionActionApi().fetchAll(request);
    dispatch({
      type: PERMISSION_ACTION_TYPES.FETCH_ALL_PERMISSION,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchPermissionAction = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PERMISSION>) => {
  try {
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await permissionActionApi().fetchPermisson();
    dispatch({
      type: PERMISSION_ACTION_TYPES.FETCH_PERMISSION,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const createPermissionAction = (
  data: PERMISSION,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PERMISSION>) => {
  try {
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await permissionActionApi().create(data);
    dispatch({
      type: PERMISSION_ACTION_TYPES.CREATE_PERMISSION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchBranchById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PERMISSION>) => {
  try {
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await permissionActionApi().fetchById(id);
    dispatch({
      type: PERMISSION_ACTION_TYPES.FETCH_BY_ID_PERMISSION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const permissionActions = {
  fetchAll: fetchAllPermissionActions,
  fetch: fetchPermissionAction,
  create: createPermissionAction,
  fetchById: fetchPermissionAction,
};