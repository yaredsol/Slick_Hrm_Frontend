import { Dispatch } from "redux";
import { COMPANY_ACCOUNT_ACTION_TYPES } from "../actiontypes";
import { ACTION_COMPANY_ACCOUNT, COMPANY_ACCOUNT } from "../actions/actioncompanyaccount";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { companyAccountApi } from "./Api";
import { data } from "react-router-dom";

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

export const fetchAllCompanyAccounts = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyAccountApi().fetchAll(request);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.FETCH_ALL_COMPANY_ACCOUNTS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCompanyAccounts = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyAccountApi().fetchTrash(request);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.FETCH_TRASH_COMPANY_ACCOUNTS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyAccountApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.FETCH_TRASH_COMPANY_ACCOUNT_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const fetchCompanyAccount = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyAccountApi().fetch();
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.FETCH_COMPANY_ACCOUNT,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCompanyAccountTrashCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyAccountApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.FETCH_TRASH_COMPANY_ACCOUNT_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createCompanyAccount = (
  data: COMPANY_ACCOUNT,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyAccountApi().create(data);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.CREATE_COMPANY_ACCOUNT,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCompanyAccount = (
  id: string,
  data: Partial<COMPANY_ACCOUNT>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyAccountApi().update(id, data);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.UPDATE_COMPANY_ACCOUNT,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteCompanyAccount = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    await companyAccountApi().delete(id);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.DELETE_COMPANY_ACCOUNT,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCompanyAccountById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyAccountApi().fetchById(id);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.FETCH_BY_ID_COMPANY_ACCOUNT,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCompanyAccountByCompanyId = (
  id: string,
 onSuccess: (data: any) => void,  
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyAccountApi().fetchByCompanyId(id);
    const companyAccounts = response.data;
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.FETCH_BY_ID_COMPANY_ACCOUNT,
       payload: companyAccounts,
    });
    onSuccess(companyAccounts);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCompanyAccounts = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    await companyAccountApi().multiSoftDelete(ids);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.MULTISOFT_DELETE_COMPANY_ACCOUNTS,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCompanyAccounts = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    await companyAccountApi().multiHardDelete(ids);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.MULTIHARD_DELETE_COMPANY_ACCOUNTS,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCompanyAccounts = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    await companyAccountApi().multiRecover(ids);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.MULTI_RECOVER_COMPANY_ACCOUNTS,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCompanyAccount = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    await companyAccountApi().singleRecover(id);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.SINGLE_RECOVER_COMPANY_ACCOUNT,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCompanyAccount = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY_ACCOUNT>) => {
  try {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: true });
    await companyAccountApi().singleHardDelete(id);
    dispatch({
      type: COMPANY_ACCOUNT_ACTION_TYPES.SINGLE_HARD_DELETE_COMPANY_ACCOUNT,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACCOUNT_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const companyAccountActions = {
  fetchAll: fetchAllCompanyAccounts,
  fetchTrash: fetchTrashCompanyAccounts,
  fetch: fetchCompanyAccount,
  create: createCompanyAccount,
  update: updateCompanyAccount,
  delete: deleteCompanyAccount,
  fetchById: fetchCompanyAccountById,
  fetchByCompanyId: fetchCompanyAccountByCompanyId,
  fetchTrashCount: fetchCompanyAccountTrashCount,
  multiSoftDelete: multiSoftDeleteCompanyAccounts,
  multiHardDelete: multiHardDeleteCompanyAccounts,
  multiRecover: multiRecoverCompanyAccounts,
  singleRecover: singleRecoverCompanyAccount,
  singleHardDelete: singleHardDeleteCompanyAccount,
};