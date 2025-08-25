import { Dispatch } from "redux";
import { COMPANY_ACTION_TYPES } from "../actiontypes";
import { ACTION_COMPANY, COMPANY } from "../actions/actionCompany";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { companyApi } from "./Api";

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

export const fetchAllCompanies = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyApi().fetchAll(request);
    dispatch({
      type: COMPANY_ACTION_TYPES.FETCH_ALL_COMPANY,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashCompanies = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyApi().fetchTrash(request);
    dispatch({
      type: COMPANY_ACTION_TYPES.FETCH_TRASH_COMPANY,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCompany = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyApi().fetchCompany();
    dispatch({
      type: COMPANY_ACTION_TYPES.FETCH_COMPANY,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: COMPANY_ACTION_TYPES.FETCH_TRASH_COMPANY_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};
export const createCompany = (
  data: FormData,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });

    // Call the API (headers already set in companyApi)
    const response = await companyApi().create(data);

    dispatch({
      type: COMPANY_ACTION_TYPES.CREATE_COMPANY,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateCompany = (
  id: string,
  data: FormData,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });

    const response = await companyApi().update(id, data);

    dispatch({
      type: COMPANY_ACTION_TYPES.UPDATE_COMPANY,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};


export const deleteCompany = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    await companyApi().delete(id);
    dispatch({
      type: COMPANY_ACTION_TYPES.DELETE_COMPANY,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchCompanyById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await companyApi().fetchById(id);
    dispatch({
      type: COMPANY_ACTION_TYPES.FETCH_BY_ID_COMPANY,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteCompanies = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    await companyApi().multiSoftDelete(ids);
    dispatch({
      type: COMPANY_ACTION_TYPES.MULTISOFT_DELETE_COMPANY,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteCompanies = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    await companyApi().multiHardDelete(ids);
    dispatch({
      type: COMPANY_ACTION_TYPES.MULTIHARD_DELETE_COMPANY,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverCompanies = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    await companyApi().multiRecovery(ids);
    dispatch({
      type: COMPANY_ACTION_TYPES.MULTI_RECOVER_COMPANY,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverCompany = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    await companyApi().singleRecovery(id);
    dispatch({
      type: COMPANY_ACTION_TYPES.SINGLE_RECOVER_COMPANY,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteCompany = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_COMPANY>) => {
  try {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: true });
    await companyApi().singleHardDelete(id);
    dispatch({
      type: COMPANY_ACTION_TYPES.SINGLE_HARD_DELETE_COMPANY,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: COMPANY_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: COMPANY_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const companyActions = {
  fetchAll: fetchAllCompanies,
  fetchTrash: fetchTrashCompanies,
  fetch: fetchCompany,
  create: createCompany,
  update: updateCompany,
  delete: deleteCompany,
  fetchById: fetchCompanyById,
  multiSoftDelete: multiSoftDeleteCompanies,
  multiHardDelete: multiHardDeleteCompanies,
  multiRecover: multiRecoverCompanies,
  singleRecover: singleRecoverCompany,
  singleHardDelete: singleHardDeleteCompany,
};
