import { ACTION_CAMPUS, CAMPUS_STATE, CAMPUS } from "../actions/actionCampus";
import { CAMPUS_ACTION_TYPES } from "../actiontypes";

const initialState: CAMPUS_STATE = {
  campusstate: [],
  campustrashstate: [],
  campusnamestate: [],
  loading: false,
};

export const CAMPUS_REDUCER = (
  state = initialState,
  action: ACTION_CAMPUS
): CAMPUS_STATE => {
  switch (action.type) {
    case CAMPUS_ACTION_TYPES.CREATE_CAMPUS:
      return {
        ...state,
        campusstate: [...state.campusstate, action.payload],
      };

    case CAMPUS_ACTION_TYPES.UPDATE_CAMPUS: {
      const { id, updatedData } = action.payload;
      return {
        ...state,
        campusstate: state.campusstate.map((campus) =>
          campus.id === id ? updatedData : campus
        ),
      };
    }

    case CAMPUS_ACTION_TYPES.DELETE_CAMPUS:
      return {
        ...state,
        campusstate: state.campusstate.filter(
          (campus) => campus.id !== action.payload
        ),
      };

    case CAMPUS_ACTION_TYPES.FETCH_ALL_CAMPUS:
      return {
        ...state,
        campusstate: action.payload,
      };

    case CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUSES:
      return {
        ...state,
        campustrashstate: action.payload,
      };

    case CAMPUS_ACTION_TYPES.FETCH_BY_ID_CAMPUS:
      return {
        ...state,
        campusstate: [action.payload],
      };

    case CAMPUS_ACTION_TYPES.FETCH_CAMPUS:
      return {
        ...state,
        campusnamestate: action.payload,
      };

    case CAMPUS_ACTION_TYPES.MULTIHARD_DELETE_CAMPUS:
    case CAMPUS_ACTION_TYPES.MULTISOFT_DELETE_CAMPUS:
      return {
        ...state,
        campusstate: state.campusstate.filter(
          (campus) => !action.payload.includes(campus.id)
        ),
      };

    case CAMPUS_ACTION_TYPES.MULTI_RECOVER_CAMPUS:
      return {
        ...state,
        campustrashstate: state.campustrashstate.filter(
          (campus) => !action.payload.includes(campus.id)
        ),
      };

    case CAMPUS_ACTION_TYPES.SINGLE_RECOVER_CAMPUS:
      return {
        ...state,
        campustrashstate: state.campustrashstate.filter(
          (campus) => campus.id !== action.payload
        ),
      };

    default:
      return state;
  }
};
