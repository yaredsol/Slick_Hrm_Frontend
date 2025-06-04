                      import { campusApi } from "./Api";   
                      import { Dispatch } from "redux";
                      import { CAMPUS_ACTION_TYPES } from "../actiontypes";
                      import { ACTION_CAMPUS, CAMPUS_STATE } from "../actions/actionCampus";

                      export const fetchAll =
                        (onSuccess: any, onFetchAllError: any, request: any) =>
                        (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                          campusApi()
                            .fetchAll(request)
                            .then((response:any) => {
                              const data = response.data;
                              useAuthDispatch({
                                type: CAMPUS_ACTION_TYPES.FETCH_ALL_CAMPUS,
                                payload: [data],
                              });
                              onSuccess();
                            })
                            .catch((err:any) => {
                              return onFetchAllError(err.message);
                            });
                        };
                      export const fetchTrashCampus =
                        (onSuccess: any, onFetchTrashError: any, request: any) =>
                        (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                          campusApi()
                            .fetchTrashCampus(request)
                            .then((response:any) => {
                              const data = response.data;
                              useAuthDispatch({
                                type: CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUSES,
                                payload: [data],
                              });
                              onSuccess();
                            })
                            .catch((err :any) => {
                              return onFetchTrashError(err.message);
                            });
                        };

                      export const fetchCampus = () => (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                        campusApi()
                          .fetchCampus()
                          .then((response :any) => {
                            useAuthDispatch({
                              type: CAMPUS_ACTION_TYPES.FETCH_CAMPUS,
                              payload: response.data,
                            });
                          });
                      };

                      export const create =
                        (data: CAMPUS_STATE, onSuccess: any, onCreateError: any) =>
                        (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                          campusApi()
                            .create(data)
                            .then((response :any) => {
                              useAuthDispatch({
                                type: CAMPUS_ACTION_TYPES.CREATE_CAMPUS,
                                payload: response.data,
                              });
                              onSuccess();
                            })
                            .catch((err: any) => {
                              if (err.response.data.message != undefined || null) {
                                return onCreateError(err.response.data.message);
                              } else if (err.response.data != null) {
                                return onCreateError(err.response.data);
                              } else {
                                return onCreateError(err.message);
                              }
                            });
                        };

                      export const update =
                        (id: any, data: CAMPUS_STATE, onSuccess: any, onUpdateError: any) =>
                        (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                          campusApi()
                            .update(id, data)
                            .then((response:any) => {
                              useAuthDispatch({
                                type: CAMPUS_ACTION_TYPES.UPDATE_CAMPUS,
                                payload: [id, response.data],
                              });
                              onSuccess();
                            })
                            .catch((err: any) => {
                              if (err.response.data.message != undefined || null) {
                                return onUpdateError(err.response.data.message);
                              } else if (err.response.data != null) {
                                return onUpdateError(err.response.data);
                              } else {
                                return onUpdateError(err.message);
                              }
                            });
                        };

                      export const Delete =
                        (id: any, onSuccess: any, onDeleteerror: any) =>
                        (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                          campusApi()
                            .delete(id)
                            .then((response:any) => {
                              useAuthDispatch({
                                type: CAMPUS_ACTION_TYPES.DELETE_CAMPUS,
                                payload: [id],
                              });
                              onSuccess();
                            })
                            .catch((err: any) => {
                              if (err.response.data.message != undefined || null) {
                                return onDeleteerror(err.response.data.message);
                              } else if (err.response.data != null) {
                                return onDeleteerror(err.response.data);
                              } else {
                                return onDeleteerror(err.message);
                              }
                            });
                        };

                      export const fetchById =
                        (id: any, onSuccess: any, onFetchByIderror: any) =>
                        (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                          campusApi()
                            .fetchById(id)
                            .then((response:any) => {
                              useAuthDispatch({
                                type: CAMPUS_ACTION_TYPES.FETCH_BY_ID_CAMPUS,
                                payload: [id],
                              });
                              onSuccess();
                            })
                            .catch((err:any) => {
                              return onFetchByIderror(err.message);
                            });
                        };

                      export const multiSoftDelete =
                        (id: any, onDeleteSuccess: any, onMultiDeleteError: any) =>
                        (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                          campusApi()
                            .multiSoftDelete(id)
                            .then((response:any) => {
                              useAuthDispatch({
                                type: CAMPUS_ACTION_TYPES.MULTISOFT_DELETE_CAMPUS,
                                payload: [id],
                              });
                              onDeleteSuccess();
                            })
                            .catch((err:any) => {
                              return onMultiDeleteError(err.message);
                            });
                        };

                      export const multiHardDelete =
                        (id: any, onDeleteSuccess: any, onDeleteError: any) =>
                        (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                          campusApi()
                            .multiHardDelete(id)
                            .then((response:any) => {
                              useAuthDispatch({
                                type: CAMPUS_ACTION_TYPES.MULTIHARD_DELETE_CAMPUS,
                                payload: [id],
                              });
                              onDeleteSuccess();
                            })
                            .catch((err: any) => {
                              if (err.response.data.message != undefined || null) {
                                return onDeleteError(err.response.data.message);
                              } else if (err.response.data != null) {
                                return onDeleteError(err.response.data);
                              } else {
                                return onDeleteError(err.message);
                              }
                            });
                        };

                      export const multiRecovory =
                        (id: any, onSuccess: any, onRecoverError: any) =>
                        (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                          campusApi()
                            .multiRecovery(id)
                            .then((response:any) => {
                              useAuthDispatch({
                                type: CAMPUS_ACTION_TYPES.MULTI_RECOVER_CAMPUS,
                                payload: [id],
                              });
                              onSuccess();
                            })
                            .catch((err:any) => {
                              return onRecoverError(err.message);
                            });
                        };
                      export const singleRecovory =
                        (id: any, onSuccess: any, onRecoverError: any) =>
                        (useAuthDispatch: Dispatch<ACTION_CAMPUS>) => {
                          campusApi()
                            .singleRecovery(id)
                            .then((response:any) => {
                              useAuthDispatch({
                                type: CAMPUS_ACTION_TYPES.SINGLE_RECOVER_CAMPUS,
                                payload: [id],
                              });
                              onSuccess();
                            })
                            .catch((err:any) => {
                              return onRecoverError(err.message);
                            });
                        };
