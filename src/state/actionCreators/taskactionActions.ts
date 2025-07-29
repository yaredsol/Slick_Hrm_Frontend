import { Dispatch } from "redux";
import { TASKACTION_ACTION_TYPES } from "../actiontypes";
import { ACTION_TASK_ACTION, TASKACTION } from "../actions/actionTaskAction";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { taskActionApi } from "./Api";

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
  err?.response?.data?.message ||
  err?.response?.data ||
  err.message ||
  "An unknown error occurred";

export const fetchAllTaskActions = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_TASK_ACTION>) => {
  try {
    dispatch({ type: TASKACTION_ACTION_TYPES.SET_LOADING, payload: true });

    const response: ApiResponse<PagedResponse<TASKACTION> | TASKACTION[]> =
      await taskActionApi().fetchAll(request);

    if (!response.data) {
      throw new Error("API returned no data for fetchAllTaskAction");
    }

    const payload = Array.isArray(response.data)
      ? response.data
      : response.data.items;

    dispatch({
      type: TASKACTION_ACTION_TYPES.FETCH_ALL_TASKACTION,
      payload,
    });

    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: TASKACTION_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({
      type: TASKACTION_ACTION_TYPES.SET_LOADING,
      payload: false,
    });
  }
};

export const fetchTaskAction = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TASK_ACTION>) => {
  try {
    dispatch({ type: TASKACTION_ACTION_TYPES.SET_LOADING, payload: true });

    const response: ApiResponse<TASKACTION[]> =
      await taskActionApi().fetchTASKACTION();

    if (!response.data) {
      throw new Error("API returned no data for fetchTaskAction");
    }

    dispatch({
      type: TASKACTION_ACTION_TYPES.FETCH_TASKACTION,
      payload: response.data,
    });

    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: TASKACTION_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({
      type: TASKACTION_ACTION_TYPES.SET_LOADING,
      payload: false,
    });
  }
};

export const createTaskAction = (
  data: TASKACTION,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TASK_ACTION>) => {
  try {
    dispatch({ type: TASKACTION_ACTION_TYPES.SET_LOADING, payload: true });

    const response: ApiResponse<TASKACTION> =
      await taskActionApi().create(data);

    if (!response.data) {
      throw new Error("API returned no data for createTaskAction");
    }

    dispatch({
      type: TASKACTION_ACTION_TYPES.CREATE_TASKACTION,
      payload: response.data,
    });

    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: TASKACTION_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({
      type: TASKACTION_ACTION_TYPES.SET_LOADING,
      payload: false,
    });
  }
};

export const fetchTaskActionById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_TASK_ACTION>) => {
  try {
    dispatch({ type: TASKACTION_ACTION_TYPES.SET_LOADING, payload: true });

    const response: ApiResponse<TASKACTION> =
      await taskActionApi().fetchById(id);

    if (!response.data) {
      throw new Error("API returned no data for fetchTaskActionById");
    }

    dispatch({
      type: TASKACTION_ACTION_TYPES.FETCH_BY_ID_TASKACTION,
      payload: response.data,
    });

    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({
      type: TASKACTION_ACTION_TYPES.SET_ERROR,
      payload: errorMessage,
    });
    onError(errorMessage);
  } finally {
    dispatch({
      type: TASKACTION_ACTION_TYPES.SET_LOADING,
      payload: false,
    });
  }
};

export const taskActionActions = {
  fetchAll: fetchAllTaskActions,
  fetch: fetchTaskAction,
  create: createTaskAction,
  fetchById: fetchTaskActionById,
};
