import { Dispatch } from "redux";
import { ROLE_PERMISSION_ACTION_TYPES } from "../actiontypes";
import { ACTION_ROLE_PERMISSION, ROLE_PERMISSION } from "../actions/actionRolePermission";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { rolePermissionApi } from "./Api";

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

export const fetchAllRolePermissions = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rolePermissionApi().fetchAll(request);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.FETCH_ALL_ROLE_PERMISSION,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashRolePermissions = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rolePermissionApi().fetchTrash(request);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.FETCH_TRASH_ROLE_PERMISSIONS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchRolePermission = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rolePermissionApi().fetchRolePermission();
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.FETCH_ROLE_PERMISSION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchRolePermissionCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rolePermissionApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.FETCH_TRASH_ROLE_PERMISSION_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createRolePermission = (
  data: ROLE_PERMISSION,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rolePermissionApi().create(data);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.CREATE_ROLE_PERMISSION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateRolePermission = (
  id: string,
  data: Partial<ROLE_PERMISSION>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rolePermissionApi().update(id, data);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.UPDATE_ROLE_PERMISSION,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteRolePermission = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    await rolePermissionApi().delete(id);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.DELETE_ROLE_PERMISSION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchRolePermissionById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await rolePermissionApi().fetchById(id);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.FETCH_BY_ID_ROLE_PERMISSION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteRolePermissions = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    await rolePermissionApi().multiSoftDelete(ids);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.MULTISOFT_DELETE_ROLE_PERMISSION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteRolePermissions = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    await rolePermissionApi().multiHardDelete(ids);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.MULTIHARD_DELETE_ROLE_PERMISSION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverRolePermissions = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    await rolePermissionApi().multiRecovery(ids);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.MULTI_RECOVER_ROLE_PERMISSION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverRolePermission = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    await rolePermissionApi().singleRecovery(id);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.SINGLE_RECOVER_ROLE_PERMISSION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteRolePermission = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE_PERMISSION>) => {
  try {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    await rolePermissionApi().singleHardDelete(id);
    dispatch({
      type: ROLE_PERMISSION_ACTION_TYPES.SINGLE_HARD_DELETE_ROLE_PERMISSION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_PERMISSION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const rolePermissionActions = {
  fetchAll: fetchAllRolePermissions,
  fetchTrash: fetchTrashRolePermissions,
  fetch: fetchRolePermission,
  create: createRolePermission,
  update: updateRolePermission,
  delete: deleteRolePermission,
  fetchById: fetchRolePermissionById,
  multiSoftDelete: multiSoftDeleteRolePermissions,
  multiHardDelete: multiHardDeleteRolePermissions,
  multiRecover: multiRecoverRolePermissions,
  singleRecover: singleRecoverRolePermission,
  singleHardDelete: singleHardDeleteRolePermission,
};