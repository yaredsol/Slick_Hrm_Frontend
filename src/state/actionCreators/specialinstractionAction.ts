import { Dispatch } from "redux";
import { SPECIALINSTRUCTION_ACTION_TYPES } from "../actiontypes";
import { ACTION_SPECIALINSTRUCTION, SPECIALINSTRUCTION } from "../actions/actionSpecialinstraction";
import { CollectionQuery } from "../../shared/models/collection-query.model";
import { specialInstructionApi } from "./Api";

type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

interface TrashCountResponse {
  count: number;
}

const getErrorMessage = (err: any): string =>
  err?.response?.data?.message ||
  err?.response?.data ||
  err.message ||
  "An unknown error occurred";

export const fetchAllSpecialInstructions = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await specialInstructionApi().fetchAll(request);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.FETCH_ALL_SPECIALINSTRUCTION,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchTrashSpecialInstructions = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback,
  request: CollectionQuery
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await specialInstructionApi().fetchTrash(request);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.FETCH_TRASH_SPECIALINSTRUCTIONS,
      payload: Array.isArray(response.data) ? response.data : response.data.items,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchSpecialInstruction = (
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await specialInstructionApi().fetchSpecialInstruction();
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.FETCH_SPECIALINSTRUCTION,
      payload: response.data,
    });
    onSuccess(response.data);
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchSpecialInstructionCount = (
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await specialInstructionApi().getTrashCount();
    const data: TrashCountResponse = response.data;
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.FETCH_TRASH_SPECIALINSTRUCTION_COUNT,
      payload: data.count,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const createSpecialInstruction = (
  data: SPECIALINSTRUCTION,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await specialInstructionApi().create(data);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.CREATE_SPECIALINSTRUCTION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const updateSpecialInstruction = (
  id: string,
  data: Partial<SPECIALINSTRUCTION>,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await specialInstructionApi().update(id, data);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.UPDATE_SPECIALINSTRUCTION,
      payload: { id, updatedData: response.data },
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const deleteSpecialInstruction = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    await specialInstructionApi().delete(id);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.DELETE_SPECIALINSTRUCTION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const fetchSpecialInstructionById = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await specialInstructionApi().fetchById(id);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.FETCH_BY_ID_SPECIALINSTRUCTION,
      payload: response.data,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiSoftDeleteSpecialInstructions = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    await specialInstructionApi().multiSoftDelete(ids);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.MULTISOFT_DELETE_SPECIALINSTRUCTION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiHardDeleteSpecialInstructions = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    await specialInstructionApi().multiHardDelete(ids);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.MULTIHARD_DELETE_SPECIALINSTRUCTION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const multiRecoverSpecialInstructions = (
  ids: string[],
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    await specialInstructionApi().multiRecovery(ids);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.MULTI_RECOVER_SPECIALINSTRUCTION,
      payload: ids,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleRecoverSpecialInstruction = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    await specialInstructionApi().singleRecovery(id);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.SINGLE_RECOVER_SPECIALINSTRUCTION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const singleHardDeleteSpecialInstruction = (
  id: string,
  onSuccess: SuccessCallback,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_SPECIALINSTRUCTION>) => {
  try {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: true });
    await specialInstructionApi().singleHardDelete(id);
    dispatch({
      type: SPECIALINSTRUCTION_ACTION_TYPES.SINGLE_HARD_DELETE_SPECIALINSTRUCTION,
      payload: id,
    });
    onSuccess();
  } catch (err) {
    const errorMessage = getErrorMessage(err);
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR, payload: errorMessage });
    onError(errorMessage);
  } finally {
    dispatch({ type: SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING, payload: false });
  }
};

export const specialInstructionActions = {
  fetchAll: fetchAllSpecialInstructions,
  fetchTrash: fetchTrashSpecialInstructions,
  fetch: fetchSpecialInstruction,
  create: createSpecialInstruction,
  update: updateSpecialInstruction,
  delete: deleteSpecialInstruction,
  fetchById: fetchSpecialInstructionById,
  multiSoftDelete: multiSoftDeleteSpecialInstructions,
  multiHardDelete: multiHardDeleteSpecialInstructions,
  multiRecover: multiRecoverSpecialInstructions,
  singleRecover: singleRecoverSpecialInstruction,
  singleHardDelete: singleHardDeleteSpecialInstruction,
};
