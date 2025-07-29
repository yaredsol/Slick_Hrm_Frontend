import { Dispatch } from "redux";
import { TASKCONTROLLER_ACTION_TYPES } from "../actiontypes";
import { ACTION_TASKCONTROLLER, TASKCONTROLLER } from "../actions/actionTaskController";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { taskControllerApi } from "./Api";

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

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

export const fetchAllTaskControllers = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
  try {
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await taskControllerApi().fetchAll(request);
    dispatch({
      type: TASKCONTROLLER_ACTION_TYPES.FETCH_ALL_TASKCONTROLLER,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTaskController = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
  try {
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await taskControllerApi().fetchTaskController();
    dispatch({
      type: TASKCONTROLLER_ACTION_TYPES.FETCH_TASKCONTROLLER,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createTaskController = (
  data: TASKCONTROLLER,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
  try {
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await taskControllerApi().create(data);
    dispatch({
      type: TASKCONTROLLER_ACTION_TYPES.CREATE_TASKCONTROLLER,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTaskControllerById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
  try {
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await taskControllerApi().fetchById(id);
    dispatch({
      type: TASKCONTROLLER_ACTION_TYPES.FETCH_BY_ID_TASKCONTROLLER,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: TASKCONTROLLER_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const taskControllerActions = {
  fetchAll: fetchAllTaskControllers,
  fetch: fetchTaskController,
  create: createTaskController,
  fetchById: fetchTaskControllerById,
};
