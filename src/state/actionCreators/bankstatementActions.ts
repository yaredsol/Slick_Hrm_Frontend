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

export const fetchBankStatementByCompanyAccountId = (
  companyAccountId: string,
  onSuccess: (data: any) => void,
  onError: ErrorCallback
) => async (dispatch: Dispatch<ACTION_BANK_STATEMENT>) => {
  try {
    dispatch({ type: BANK_STATEMENT_ACTION_TYPES.SET_LOADING, payload: true });
    const response = await bankStatementApi().fetchById(companyAccountId);
    dispatch({
      type: BANK_STATEMENT_ACTION_TYPES.FETCH_BY_ID_BANK_STATEMENT,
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


export const bankStatementActions = {
  fetchById: fetchBankStatementByCompanyAccountId,
};