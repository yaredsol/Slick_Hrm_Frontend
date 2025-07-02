import { CAMPUS_ACTION_TYPES } from "../actiontypes";
import { CAMPUS_STATE, ACTION_CAMPUS, CAMPUS } from "../actions/actionCampus";

const initialState: CAMPUS_STATE = {
  entities: {},
  trash: {},
  activeIds: [],
  trashIds: [],
  loading: false,
  error: null,
  lastUpdated: undefined,
  totalCount: 0
};

// Helper to normalize API data to our state shape
const normalizeCampus = (data: any): CAMPUS => ({
  id: data.id,
  campusName: data.campusName,
  description: data.description,
  campusCode: data.campusCode
});

export const campusReducer = (
  state: CAMPUS_STATE = initialState,
  action: ACTION_CAMPUS
): CAMPUS_STATE => {
  switch (action.type) {
    case CAMPUS_ACTION_TYPES.FETCH_ALL_CAMPUS:
      const allCampuses = Array.isArray(action.payload) 
        ? action.payload.map(normalizeCampus)
        : [];
      return {
        ...state,
        entities: allCampuses.reduce(
          (acc, campus) => ({ ...acc, [campus.id]: campus }),
          {} as Record<string, CAMPUS>
        ),
        activeIds: allCampuses.map((campus) => campus.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: allCampuses.length
      };

    case CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUSES:
      const trashCampuses = Array.isArray(action.payload)
        ? action.payload.map(normalizeCampus)
        : [];
      return {
        ...state,
        trash: trashCampuses.reduce(
          (acc, campus) => ({ ...acc, [campus.id]: campus }),
          {} as Record<string, CAMPUS>
        ),
        trashIds: trashCampuses.map((campus) => campus.id),
        loading: false,
        error: null,
        lastUpdated: Date.now()
      };

    case CAMPUS_ACTION_TYPES.FETCH_CAMPUS:
      const fetchedCampuses = Array.isArray(action.payload)
        ? action.payload.map(normalizeCampus)
        : [];
      return {
        ...state,
        entities: fetchedCampuses.reduce(
          (acc, campus) => ({ ...acc, [campus.id]: campus }),
          state.entities
        ),
        loading: false,
        error: null,
        lastUpdated: Date.now()
      };

    case CAMPUS_ACTION_TYPES.FETCH_BY_ID_CAMPUS:
      const campus = normalizeCampus(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [campus.id]: campus
        },
        activeIds: state.activeIds.includes(campus.id)
          ? state.activeIds
          : [...state.activeIds, campus.id],
        loading: false,
        error: null,
        lastUpdated: Date.now()
      };

    // ... rest of your reducer cases remain the same ...
    // Just ensure any payload data going into entities is normalized

    default:
      return state;
  }
};