import { Dispatch } from "redux";
import { EMPLOYEE_ACTION_TYPES } from "../actiontypes";
import { ACTION_EMPLOYEE, EMPLOYEE } from "../actions/actionEmployee";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { employeeApi } from "./Api";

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

// Fetch all employees
export const fetchAllEmployees = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await employeeApi().fetchAll(request);
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.FETCH_ALL_EMPLOYEE,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Fetch trash employees
export const fetchTrashEmployees = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await employeeApi().fetchTrash(request);
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.FETCH_TRASH_EMPLOYEES,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Fetch employee by ID
export const fetchEmployeeById = (
  onSuccess: (data: EMPLOYEE) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await employeeApi().fetchById();
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.FETCH_BY_ID_EMPLOYEE,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Create employee
export const createEmployee = (
  data: EMPLOYEE,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await employeeApi().create(data);
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.CREATE_EMPLOYEE,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Update employee
export const updateEmployee = (
  id: string,
  data: Partial<EMPLOYEE>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await employeeApi().update(id, data);
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.UPDATE_EMPLOYEE,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateEmployeeProfile = (
  data: FormData,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });

    const response = await employeeApi().updateProfile(data);

    dispatch({
      type: EMPLOYEE_ACTION_TYPES.UPDATE_EMPLOYEE_PROFILE,
      payload: { updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
// Soft delete employee
export const deleteEmployee = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    await employeeApi().delete(id);
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.DELETE_EMPLOYEE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Multi-soft delete employees
export const multiSoftDeleteEmployees = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    await employeeApi().multiSoftDelete(ids);
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.MULTISOFT_DELETE_EMPLOYEE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Multi-hard delete employees
export const multiHardDeleteEmployees = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    await employeeApi().multiHardDelete(ids);
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.MULTIHARD_DELETE_EMPLOYEE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Multi-recover employees
export const multiRecoverEmployees = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    await employeeApi().multiRecovery(ids);
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.MULTI_RECOVER_EMPLOYEE,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Single recover employee
export const singleRecoverEmployee = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    await employeeApi().singleRecovery(id);
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.SINGLE_RECOVER_EMPLOYEE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Single hard delete employee
export const singleHardDeleteEmployee = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    await employeeApi().singleHardDelete(id);
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.SINGLE_HARD_DELETE_EMPLOYEE,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

// Fetch trash count
export const fetchEmployeeTrashCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await employeeApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.FETCH_TRASH_EMPLOYEE_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};


export const fetchEmployee = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_EMPLOYEE>) => {
  try {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await employeeApi().fetchemployee();
    dispatch({
      type: EMPLOYEE_ACTION_TYPES.FETCH_EMPLOYEE,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: EMPLOYEE_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
// Export all actions
export const employeeActions = {
  fetchAll: fetchAllEmployees,
  fetchTrash: fetchTrashEmployees,
  fetchById: fetchEmployeeById,
  updateEmployeeProfile:updateEmployeeProfile,
  fetchEmployee:fetchEmployee,
  create: createEmployee,
  update: updateEmployee,
  delete: deleteEmployee,
  multiSoftDelete: multiSoftDeleteEmployees,
  multiHardDelete: multiHardDeleteEmployees,
  multiRecover: multiRecoverEmployees,
  singleRecover: singleRecoverEmployee,
  singleHardDelete: singleHardDeleteEmployee,
  fetchTrashCount: fetchEmployeeTrashCount,
};