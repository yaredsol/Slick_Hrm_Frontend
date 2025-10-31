import { Dispatch } from "redux";
import { BANK_STATEMENT_ACTION_TYPES } from "../actiontypes";
import { ACTION_BANK_STATEMENT, BANK_STATEMENT } from "../actions/actionBankStatement";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { bankStatementApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message || err?.response?.data || err.message || "An unknown error occurred";

export const fetchAllBankStatements = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await bankStatementApi().fetchAll(request);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.FETCH_ALL_BANK_STATEMENT,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashBankStatements = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await bankStatementApi().fetchTrash(request);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.FETCH_TRASH_BANK_STATEMENTS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchBankStatement = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await bankStatementApi().fetchBankStatement();
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.FETCH_BANK_STATEMENT,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchBankStatementCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await bankStatementApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.FETCH_TRASH_BANK_STATEMENT_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createBankStatement = (
  data: BANK_STATEMENT,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await bankStatementApi().create(data);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.CREATE_BANK_STATEMENT,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateBankStatement = (
  id: string,
  data: Partial<BANK_STATEMENT>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await bankStatementApi().update(id, data);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.UPDATE_BANK_STATEMENT,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteBankStatement = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await bankStatementApi().delete(id);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.DELETE_BANK_STATEMENT,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchBankStatementById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await bankStatementApi().fetchById(id);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.FETCH_BY_ID_BANK_STATEMENT,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteBankStatements = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await bankStatementApi().multiSoftDelete(ids);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.MULTISOFT_DELETE_BANK_STATEMENT,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteBankStatements = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await bankStatementApi().multiHardDelete(ids);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.MULTIHARD_DELETE_BANK_STATEMENT,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverBankStatements = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await bankStatementApi().multiRecovery(ids);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.MULTI_RECOVER_BANK_STATEMENT,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverBankStatement = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await bankStatementApi().singleRecovery(id);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.SINGLE_RECOVER_BANK_STATEMENT,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteBankStatement = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    await bankStatementApi().singleHardDelete(id);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.SINGLE_HARD_DELETE_BANK_STATEMENT,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const bankStatementActions = {
  fetchAll: fetchAllBankStatements,
  fetchTrash: fetchTrashBankStatements,
  fetch: fetchBankStatement,
  create: createBankStatement,
  update: updateBankStatement,
  delete: deleteBankStatement,
  fetchById: fetchBankStatementById,
  multiSoftDelete: multiSoftDeleteBankStatements,
  multiHardDelete: multiHardDeleteBankStatements,
  multiRecover: multiRecoverBankStatements,
  singleRecover: singleRecoverBankStatement,
  singleHardDelete: singleHardDeleteBankStatement,
};