import { Dispatch } from "redux";
import { BRANCH_ACTION_TYPES } from "../actiontypes";
import { ACTION_BRANCH, BRANCH } from "../actions/actionBranch";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { branchApi } from "./Api";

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

export const fetchAllBranches = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await branchApi().fetchAll(request);
    dispatch({
      type: BRANCH_ACTION_TYPES.FETCH_ALL_BRANCH,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashBranches = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await branchApi().fetchTrash(request);
    dispatch({
      type: BRANCH_ACTION_TYPES.FETCH_TRASH_BRANCHES,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchBranch = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await branchApi().fetchBranch();
    dispatch({
      type: BRANCH_ACTION_TYPES.FETCH_BRANCH,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await branchApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: BRANCH_ACTION_TYPES.FETCH_TRASH_BRANCH_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createBranch = (
  data: BRANCH,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await branchApi().create(data);
    dispatch({
      type: BRANCH_ACTION_TYPES.CREATE_BRANCH,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateBranch = (
  id: string,
  data: Partial<BRANCH>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await branchApi().update(id, data);
    dispatch({
      type: BRANCH_ACTION_TYPES.UPDATE_BRANCH,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteBranch = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    await branchApi().delete(id);
    dispatch({
      type: BRANCH_ACTION_TYPES.DELETE_BRANCH,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchBranchById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await branchApi().fetchById(id);
    dispatch({
      type: BRANCH_ACTION_TYPES.FETCH_BY_ID_BRANCH,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteBranches = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    await branchApi().multiSoftDelete(ids);
    dispatch({
      type: BRANCH_ACTION_TYPES.MULTISOFT_DELETE_BRANCH,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteBranches = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    await branchApi().multiHardDelete(ids);
    dispatch({
      type: BRANCH_ACTION_TYPES.MULTIHARD_DELETE_BRANCH,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverBranches = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    await branchApi().multiRecovery(ids);
    dispatch({
      type: BRANCH_ACTION_TYPES.MULTI_RECOVER_BRANCH,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverBranch = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    await branchApi().singleRecovery(id);
    dispatch({
      type: BRANCH_ACTION_TYPES.SINGLE_RECOVER_BRANCH,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteBranch = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });
    await branchApi().singleHardDelete(id);
    dispatch({
      type: BRANCH_ACTION_TYPES.SINGLE_HARD_DELETE_BRANCH,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const fetchBranchesByCompanyId = (
  companyId: string,
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BRANCH>) => {
  try {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: true });

    // Call the API for branches by company ID
    const response = await branchApi().fetchByCompanyId(companyId);

    dispatch({
      type: BRANCH_ACTION_TYPES.FETCH_BRANCH_BY_COMPANY_ID,
      payload: response.data,
    });

    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BRANCH_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BRANCH_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const branchActions = {
  fetchAll: fetchAllBranches,
  fetchTrash: fetchTrashBranches,
  fetch: fetchBranch,
  create: createBranch,
  update: updateBranch,
  delete: deleteBranch,
  fetchById: fetchBranchById,
  fetchBranchesByCompanyId:fetchBranchesByCompanyId,
  multiSoftDelete: multiSoftDeleteBranches,
  multiHardDelete: multiHardDeleteBranches,
  multiRecover: multiRecoverBranches,
  singleRecover: singleRecoverBranch,
  singleHardDelete: singleHardDeleteBranch,
};