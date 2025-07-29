import { Dispatch } from "redux";
import { CONTROLLERACTION_ACTION_TYPES } from "../actiontypes";
import { ACTION_CONTROLLERACTION, CONTROLLERACTION } from "../actions/actionControllerAction";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { controllerActionApi } from "./Api";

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

export const fetchAllControllerActions = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_CONTROLLERACTION>) => {
  try {
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await controllerActionApi().fetchAll(request);
    dispatch({
      type: CONTROLLERACTION_ACTION_TYPES.FETCH_ALL_CONTROLLERACTION,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchControllerAction = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CONTROLLERACTION>) => {
  try {
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await controllerActionApi().fetchControllerAction();
    dispatch({
      type: CONTROLLERACTION_ACTION_TYPES.FETCH_CONTROLLERACTION,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};


export const createControllerAction = (
  data: CONTROLLERACTION,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CONTROLLERACTION>) => {
  try {
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await controllerActionApi().create(data);
    dispatch({
      type: CONTROLLERACTION_ACTION_TYPES.CREATE_CONTROLLERACTION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchControllerActionById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_CONTROLLERACTION>) => {
  try {
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await controllerActionApi().fetchById(id);
    dispatch({
      type: CONTROLLERACTION_ACTION_TYPES.FETCH_BY_ID_CONTROLLERACTION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: CONTROLLERACTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const controllerActionActions = {
  fetchAll: fetchAllControllerActions,
  fetch: fetchControllerAction,
  create: createControllerAction,
  fetchById: fetchControllerActionById,
};
