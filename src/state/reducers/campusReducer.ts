import {
  ACTION_CAMPUS,
  CAMPUS_STATE,
 } from "../actions/actionCampus";
 import { CAMPUS_ACTION_TYPES } from "../actiontypes";
 
 const initialState = {
  campusstate: [],
  campustrashstate: [],
  campusnamestate:[],
  loading: false,
  total: 0,
 };
 
 export const CAMPUS_REDUCER = (
  state: CAMPUS_STATE = initialState,
  action: ACTION_CAMPUS
 ) => {
  switch (action.type) {
    case CAMPUS_ACTION_TYPES.CREATE_CAMPUS:
      return {
        ...state,
        campusstate: [...state.campusstate, action.payload],
      };
 
    case CAMPUS_ACTION_TYPES.UPDATE_CAMPUS:
      return {
        ...state,
        campusstate: state.campusstate.map((campus) =>
          {
          //@ts-expect-error
            return campus.id == action.payload[1].id
              ? action.payload[1]
              : campus;
          }
        ),
      };
    case CAMPUS_ACTION_TYPES.DELETE_CAMPUS:
      return {
        ...state,
        campusstate: state.campusstate.filter(
          (
            campus //@ts-ignore
          ) => campus.id != action.payload
        ),
      };
    case CAMPUS_ACTION_TYPES.FETCH_ALL_CAMPUS:
      return {
        ...state,
        campusstate: action.payload[0],
        total: action.payload[1],
      };
    case CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUSES:
      return {
        ...state,
        campustrashstate: action.payload[0],
        total: action.payload[1],
      };
    case CAMPUS_ACTION_TYPES.FETCH_BY_ID_CAMPUS:
      return {
        ...state,
        campusstate: action.payload,
      };
    case CAMPUS_ACTION_TYPES.FETCH_CAMPUS:
      return {
        ...state,
        campusnamestate: action.payload,
      };
    case CAMPUS_ACTION_TYPES.MULTIHARD_DELETE_CAMPUS:
      return {
        ...state,
        campusstate: state.campusstate.filter(
         (
           campus //@ts-ignore
         ) => action.payload[0].every(function (e) {
          return campus.id != e;
      })
        ),
      };
    case CAMPUS_ACTION_TYPES.MULTISOFT_DELETE_CAMPUS:
      return {
        ...state,
        campusstate: state.campusstate.filter(
         (
           campus //@ts-ignore
         ) => action.payload[0].every(function (e) {
          return campus.id != e;
      })
        ),
      };
    case CAMPUS_ACTION_TYPES.MULTI_RECOVER_CAMPUS:
      return {
        ...state,
        campustrashstate: state.campustrashstate.filter(
          (
            campus //@ts-ignore
          ) => action.payload[0].every(function (e) {
           return campus.id != e;
       })
        ),
      };
    case CAMPUS_ACTION_TYPES.SINGLE_RECOVER_CAMPUS:
      return {
        ...state,
        campustrashstate: state.campustrashstate.filter(
          (
            campus //@ts-ignore
          ) => campus.id != action.payload
        ),
      };
 
    default:
      return state;
  }
 };