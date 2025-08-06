import { Dispatch } from "redux";
import { PERMISSION_ACTION_TYPES } from "../actiontypes";
import { ACTION_PERMISSION, PERMISSION } from "../actions/actionPermisson";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { permissionActionApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;



const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

export const fetchAllPermissionActions = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_PERMISSION>) => {
  try {
    dispatch({ type: PERMISSION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await permissionActionApi().fetchAll();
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


export const fetchPermissionById = (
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
  fetchById: fetchPermissionById,
};