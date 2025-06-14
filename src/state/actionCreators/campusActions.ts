import { campusApi } from "./Api";
import { Dispatch } from "redux";
import { CAMPUS_ACTION_TYPES } from "../actiontypes";
import { ACTION_CAMPUS, CAMPUS_STATE } from "../actions/actionCampus";

// Helper types
type SuccessCallback = () => void;
type ErrorCallback = (message: string) => void;

export const fetchAll =
  (onSuccess: SuccessCallback, onFetchAllError: ErrorCallback, request: any) =>
  (dispatch: Dispatch<ACTION_CAMPUS>) => {
    campusApi()
      .fetchAll(request)
      .then((response: any) => {
        dispatch({
          type: CAMPUS_ACTION_TYPES.FETCH_ALL_CAMPUS,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err: any) => {
        onFetchAllError(err?.response?.data?.message || err.message);
      });
  };

export const fetchTrashCampus =
  (onSuccess: SuccessCallback, onFetchTrashError: ErrorCallback, request: any) =>
  (dispatch: Dispatch<ACTION_CAMPUS>) => {
    campusApi()
      .fetchTrashCampus(request)
      .then((response: any) => {
        dispatch({
          type: CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUSES,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err: any) => {
        onFetchTrashError(err?.response?.data?.message || err.message);
      });
  };

export const fetchCampus = () => (dispatch: Dispatch<ACTION_CAMPUS>) => {
  campusApi()
    .fetchCampus()
    .then((response: any) => {
      dispatch({
        type: CAMPUS_ACTION_TYPES.FETCH_CAMPUS,
        payload: response.data,
      });
    })
    .catch((err: any) => {
      console.error("fetchCampus error:", err?.response?.data?.message || err.message);
    });
};

export const create =
  (data: CAMPUS_STATE, onSuccess: SuccessCallback, onCreateError: ErrorCallback) =>
  (dispatch: Dispatch<ACTION_CAMPUS>) => {
    campusApi()
      .create(data)
      .then((response: any) => {
        dispatch({
          type: CAMPUS_ACTION_TYPES.CREATE_CAMPUS,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err: any) => {
        onCreateError(err?.response?.data?.message || err?.response?.data || err.message);
      });
  };

export const update =
  (id: number, data: CAMPUS_STATE, onSuccess: SuccessCallback, onUpdateError: ErrorCallback) =>
  (dispatch: Dispatch<ACTION_CAMPUS>) => {
    campusApi()
      .update(id, data)
      .then((response: any) => {
        dispatch({
          type: CAMPUS_ACTION_TYPES.UPDATE_CAMPUS,
          payload: { id, updatedData: response.data },
        });
        onSuccess();
      })
      .catch((err: any) => {
        onUpdateError(err?.response?.data?.message || err?.response?.data || err.message);
      });
  };

export const Delete =
  (id: number, onSuccess: SuccessCallback, onDeleteError: ErrorCallback) =>
  (dispatch: Dispatch<ACTION_CAMPUS>) => {
    campusApi()
      .delete(id)
      .then(() => {
        dispatch({
          type: CAMPUS_ACTION_TYPES.DELETE_CAMPUS,
          payload: id,
        });
        onSuccess();
      })
      .catch((err: any) => {
        onDeleteError(err?.response?.data?.message || err?.response?.data || err.message);
      });
  };

export const fetchById =
  (id: number, onSuccess: SuccessCallback, onFetchByIdError: ErrorCallback) =>
  (dispatch: Dispatch<ACTION_CAMPUS>) => {
    campusApi()
      .fetchById(id)
      .then((response: any) => {
        dispatch({
          type: CAMPUS_ACTION_TYPES.FETCH_BY_ID_CAMPUS,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err: any) => {
        onFetchByIdError(err?.response?.data?.message || err.message);
      });
  };
export const multiSoftDelete =
  (ids: number[], onSuccess: SuccessCallback, onError: ErrorCallback) =>
  (dispatch: Dispatch<ACTION_CAMPUS>) => {
    campusApi()
      .multiSoftDelete(ids)
      .then(() => {
        dispatch({
          type: CAMPUS_ACTION_TYPES.MULTISOFT_DELETE_CAMPUS,
          payload: ids, // Send as array
        });
        onSuccess();
      })
      .catch((err: any) => {
        onError(err?.response?.data?.message || err.message);
      });
  };

export const multiHardDelete =
  (ids: number[], onSuccess: SuccessCallback, onError: ErrorCallback) =>
  (dispatch: Dispatch<ACTION_CAMPUS>) => {
    campusApi()
      .multiHardDelete(ids)
      .then(() => {
        dispatch({
          type: CAMPUS_ACTION_TYPES.MULTIHARD_DELETE_CAMPUS,
          payload: ids, // Send as array
        });
        onSuccess();
      })
      .catch((err: any) => {
        onError(err?.response?.data?.message || err?.response?.data || err.message);
      });
  };

export const multiRecovery =
  (ids: number[], onSuccess: SuccessCallback, onError: ErrorCallback) =>
  (dispatch: Dispatch<ACTION_CAMPUS>) => {
    campusApi()
      .multiRecovery(ids)
      .then(() => {
        dispatch({
          type: CAMPUS_ACTION_TYPES.MULTI_RECOVER_CAMPUS,
          payload: ids, // Send as array
        });
        onSuccess();
      })
      .catch((err: any) => {
        onError(err?.response?.data?.message || err.message);
      });
  };


export const singleRecovery =
  (id: number, onSuccess: SuccessCallback, onError: ErrorCallback) =>
  (dispatch: Dispatch<ACTION_CAMPUS>) => {
    campusApi()
      .singleRecovery(id)
      .then(() => {
        dispatch({
          type: CAMPUS_ACTION_TYPES.SINGLE_RECOVER_CAMPUS,
          payload: id,
        });
        onSuccess();
      })
      .catch((err: any) => {
        onError(err?.response?.data?.message || err.message);
      });
  };
