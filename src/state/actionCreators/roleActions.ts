import { Dispatch } from "redux";
import { ROLE_ACTION_TYPES } from "../actiontypes";
import { ACTION_ROLE, ROLE } from "../actions/actionRole";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { roleApi } from "./Api";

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

export const fetchAllRoles = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await roleApi().fetchAll(request);
    dispatch({
      type: ROLE_ACTION_TYPES.FETCH_ALL_ROLE,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashRoles = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await roleApi().fetchTrash(request);
    dispatch({
      type: ROLE_ACTION_TYPES.FETCH_TRASH_ROLES,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchRole = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await roleApi().fetchRole();
    dispatch({
      type: ROLE_ACTION_TYPES.FETCH_ROLE,
      payload: response.data, // Direct response for simple endpoint
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await roleApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    
    dispatch({
      type: ROLE_ACTION_TYPES.FETCH_TRASH_ROLE_COUNT,
      payload: data.count,
    });  
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createRole = (
  data: ROLE,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await roleApi().create(data);
    dispatch({
      type: ROLE_ACTION_TYPES.CREATE_ROLE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateRole = (
  id: string,
  data: Partial<ROLE>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await roleApi().update(id.toString(), data);
    dispatch({
      type: ROLE_ACTION_TYPES.UPDATE_ROLE,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteRole = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    await roleApi().delete(id.toString());
    dispatch({
      type: ROLE_ACTION_TYPES.DELETE_ROLE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchRoleById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await roleApi().fetchById(id.toString());
    dispatch({
      type: ROLE_ACTION_TYPES.FETCH_BY_ID_ROLE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const addRolePermissions = (
  data: { roleId: string; permissionIds: string[] },
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });

    const response = await roleApi().addRolePermissions(data);

    dispatch({ type: ROLE_ACTION_TYPES.ADD_ROLE_PERMISSIONS, payload: response.data });

    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteRoles = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    await roleApi().multiSoftDelete(ids.map(id => id.toString()));
    dispatch({
      type: ROLE_ACTION_TYPES.MULTISOFT_DELETE_ROLE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteRoles = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    await roleApi().multiHardDelete(ids.map(id => id.toString()));
    dispatch({
      type: ROLE_ACTION_TYPES.MULTIHARD_DELETE_ROLE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverRoles = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    await roleApi().multiRecovery(ids.map(id => id.toString()));
    dispatch({
      type: ROLE_ACTION_TYPES.MULTI_RECOVER_ROLE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverRole = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    await roleApi().singleRecovery(id.toString());
    dispatch({
      type: ROLE_ACTION_TYPES.SINGLE_RECOVER_ROLE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteRole = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    await roleApi().singleHardDelete(id.toString());
    dispatch({
      type: ROLE_ACTION_TYPES.SINGLE_HARD_DELETE_ROLE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const removeRolePermission = (
  data: { roleId: string; permissionId: string },
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_ROLE>) => {
  try {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await roleApi().removeRolePermission(data);
    dispatch({
      type: ROLE_ACTION_TYPES.REMOVE_ROLE_PERMISSION,
      payload: { roleId: data.roleId, permissionId: data.permissionId },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: ROLE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: ROLE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const roleActions = {
  fetchAll: fetchAllRoles,
  fetchTrash: fetchTrashRoles,
  fetch: fetchRole,
  create: createRole,
  update: updateRole,
  delete: deleteRole,
  fetchById: fetchRoleById,
  multiSoftDelete: multiSoftDeleteRoles,
  multiHardDelete: multiHardDeleteRoles,
  multiRecover: multiRecoverRoles,
  singleRecover: singleRecoverRole,
  singleHardDelete: singleHardDeleteRole,
  addRolePermissions:addRolePermissions,
    removeRolePermission:  removeRolePermission,
};