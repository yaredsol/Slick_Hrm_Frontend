import { Dispatch } from "redux";
import { LOAN_ACTION_TYPES } from "../actiontypes";
import { ACTION_LOAN, LOAN } from "../actions/actionLoan";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { loanApi } from "./Api";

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

export const fetchAllLoans = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await loanApi().fetchAll(request);
    dispatch({
      type: LOAN_ACTION_TYPES.FETCH_ALL_LOAN,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashLoans = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await loanApi().fetchTrash(request);
    dispatch({
      type: LOAN_ACTION_TYPES.FETCH_TRASH_LOANS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchLoan = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await loanApi().fetchLoan();
    dispatch({
      type: LOAN_ACTION_TYPES.FETCH_LOAN,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await loanApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: LOAN_ACTION_TYPES.FETCH_TRASH_LOAN_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createLoan = (
  data: LOAN,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await loanApi().create(data);
    dispatch({
      type: LOAN_ACTION_TYPES.CREATE_LOAN,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateLoan = (
  id: string,
  data: Partial<LOAN>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await loanApi().update(id, data);
    dispatch({
      type: LOAN_ACTION_TYPES.UPDATE_LOAN,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteLoan = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    await loanApi().delete(id);
    dispatch({
      type: LOAN_ACTION_TYPES.DELETE_LOAN,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchLoanById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await loanApi().fetchById(id);
    dispatch({
      type: LOAN_ACTION_TYPES.FETCH_BY_ID_LOAN,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteLoans = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    await loanApi().multiSoftDelete(ids);
    dispatch({
      type: LOAN_ACTION_TYPES.MULTISOFT_DELETE_LOAN,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteLoans = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    await loanApi().multiHardDelete(ids);
    dispatch({
      type: LOAN_ACTION_TYPES.MULTIHARD_DELETE_LOAN,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverLoans = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    await loanApi().multiRecovery(ids);
    dispatch({
      type: LOAN_ACTION_TYPES.MULTI_RECOVER_LOAN,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverLoan = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    await loanApi().singleRecovery(id);
    dispatch({
      type: LOAN_ACTION_TYPES.SINGLE_RECOVER_LOAN,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteLoan = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_LOAN>) => {
  try {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: true });
    await loanApi().singleHardDelete(id);
    dispatch({
      type: LOAN_ACTION_TYPES.SINGLE_HARD_DELETE_LOAN,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: LOAN_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: LOAN_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const loanActions = {
  fetchAll: fetchAllLoans,
  fetchTrash: fetchTrashLoans,
  fetch: fetchLoan,
  create: createLoan,
  update: updateLoan,
  delete: deleteLoan,
  fetchById: fetchLoanById,
  multiSoftDelete: multiSoftDeleteLoans,
  multiHardDelete: multiHardDeleteLoans,
  multiRecover: multiRecoverLoans,
  singleRecover: singleRecoverLoan,
  singleHardDelete: singleHardDeleteLoan,
};