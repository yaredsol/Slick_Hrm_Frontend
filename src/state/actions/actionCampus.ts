import { CAMPUS_ACTION_TYPES } from "../actiontypes";

// Campus data structure
export interface CAMPUS {
  id: number;
  campusName: string;
  campusDescription: string;
  campusCode: string;
  managerId: number;
}

// Campus state shape in Redux store
export interface CAMPUS_STATE {
  loading?: boolean;
  campusstate: CAMPUS[];
  campustrashstate: CAMPUS[];
  campusnamestate: CAMPUS[];
}

// Action Interfaces

interface CREATE_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.CREATE_CAMPUS;
  payload: CAMPUS;
}

interface UPDATE_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.UPDATE_CAMPUS;
  payload: {
    id: number;
    updatedData: CAMPUS;
  };
}

interface DELETE_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.DELETE_CAMPUS;
  payload: number; // just the deleted campus ID
}

interface FETCH_ALL_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.FETCH_ALL_CAMPUS;
  payload: CAMPUS[];
}

interface FETCH_TRASH_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUSES;
  payload: CAMPUS[];
}

interface FETCH_BY_ID_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.FETCH_BY_ID_CAMPUS;
  payload: CAMPUS;
}

interface FETCH_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.FETCH_CAMPUS;
  payload: CAMPUS[];
}
interface MULTIHARD_DELETE_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.MULTIHARD_DELETE_CAMPUS;
  payload: number[]; // array of campus IDs
}

interface MULTISOFT_DELETE_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.MULTISOFT_DELETE_CAMPUS;
  payload: number[]; // array of campus IDs
}

interface MULTI_RECOVER_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.MULTI_RECOVER_CAMPUS;
  payload: number[]; // array of campus IDs
}

interface SINGLE_RECOVER_CAMPUS_ACTION {
  type: CAMPUS_ACTION_TYPES.SINGLE_RECOVER_CAMPUS;
  payload: number; // ID
}

// Union type for all actions
export type ACTION_CAMPUS =
  | CREATE_CAMPUS_ACTION
  | UPDATE_CAMPUS_ACTION
  | DELETE_CAMPUS_ACTION
  | FETCH_ALL_CAMPUS_ACTION
  | FETCH_TRASH_CAMPUS_ACTION
  | FETCH_CAMPUS_ACTION
  | FETCH_BY_ID_CAMPUS_ACTION
  | MULTIHARD_DELETE_CAMPUS_ACTION
  | MULTISOFT_DELETE_CAMPUS_ACTION
  | MULTI_RECOVER_CAMPUS_ACTION
  | SINGLE_RECOVER_CAMPUS_ACTION;
