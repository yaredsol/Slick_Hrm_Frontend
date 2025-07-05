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
  totalCount: 0,
  trashCount: 0, 
};

const normalizeCampus = (data: any): CAMPUS => ({
  id: data.id,
  campusName: data.campusName,
  description: data.description,
  campusCode: data.campusCode,
  daysUntilHardDelete: data.daysUntilHardDelete, 
});

export const campusReducer = (
  state: CAMPUS_STATE = initialState,
  action: ACTION_CAMPUS
): CAMPUS_STATE => {
  switch (action.type) {
    case CAMPUS_ACTION_TYPES.FETCH_ALL_CAMPUS:
      const all = action.payload.map(normalizeCampus);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };
    case CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUS_COUNT:
      return {
        ...state,
        trashCount: action.payload, // Assuming payload is the count number
        loading: false,
        error: null,
      };
    case CAMPUS_ACTION_TYPES.FETCH_TRASH_CAMPUSES:
      const trash = action.payload.map(normalizeCampus);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case CAMPUS_ACTION_TYPES.FETCH_CAMPUS:
      const fetched = action.payload.map(normalizeCampus);
      return {
        ...state,
        entities: {
          ...state.entities,
          ...fetched.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        },
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case CAMPUS_ACTION_TYPES.FETCH_BY_ID_CAMPUS:
      const single = normalizeCampus(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [single.id]: single,
        },
        activeIds: state.activeIds.includes(single.id)
          ? state.activeIds
          : [...state.activeIds, single.id],
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case CAMPUS_ACTION_TYPES.CREATE_CAMPUS:
      const newCampus = normalizeCampus(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newCampus.id]: newCampus,
        },
        activeIds: [...state.activeIds, newCampus.id],
        totalCount: state.totalCount + 1,
        loading: false,
        error: null,
      };

    case CAMPUS_ACTION_TYPES.UPDATE_CAMPUS:
      const { id, updatedData } = action.payload;
      return {
        ...state,
        entities: {
          ...state.entities,
          [id]: {
            ...state.entities[id],
            ...updatedData,
          },
        },
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case CAMPUS_ACTION_TYPES.DELETE_CAMPUS:
    case CAMPUS_ACTION_TYPES.SINGLE_HARD_DELETE_CAMPUS:
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => key !== action.payload)
        ),
        activeIds: state.activeIds.filter((cid) => cid !== action.payload),
        totalCount: state.totalCount - 1,
        loading: false,
        error: null,
      };

    case CAMPUS_ACTION_TYPES.MULTIHARD_DELETE_CAMPUS:
      const idsToDelete = action.payload;
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => !idsToDelete.includes(key))
        ),
        activeIds: state.activeIds.filter((id) => !idsToDelete.includes(id)),
        totalCount: state.totalCount - idsToDelete.length,
        loading: false,
        error: null,
      };

    case CAMPUS_ACTION_TYPES.MULTISOFT_DELETE_CAMPUS:
      const softDeleted = action.payload;
      const newTrash = softDeleted.reduce(
        (acc, id) => ({
          ...acc,
          [id]: state.entities[id],
        }),
        {}
      );
      return {
        ...state,
        trash: { ...state.trash, ...newTrash },
        trashIds: [...state.trashIds, ...softDeleted],
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([id]) => !softDeleted.includes(id))
        ),
        activeIds: state.activeIds.filter((id) => !softDeleted.includes(id)),
        loading: false,
        error: null,
      };

    case CAMPUS_ACTION_TYPES.MULTI_RECOVER_CAMPUS:
      const recoveredIds = action.payload;
      const recovered = recoveredIds.reduce(
        (acc, id) => ({
          ...acc,
          [id]: state.trash[id],
        }),
        {}
      );
      return {
        ...state,
        entities: { ...state.entities, ...recovered },
        activeIds: [...state.activeIds, ...recoveredIds],
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([id]) => !recoveredIds.includes(id))
        ),
        trashIds: state.trashIds.filter((id) => !recoveredIds.includes(id)),
        loading: false,
        error: null,
      };

    case CAMPUS_ACTION_TYPES.SINGLE_RECOVER_CAMPUS:
      const recoverId = action.payload;
      const recoverCampus = state.trash[recoverId];
      return {
        ...state,
        entities: {
          ...state.entities,
          [recoverId]: recoverCampus,
        },
        activeIds: [...state.activeIds, recoverId],
        trashIds: state.trashIds.filter((id) => id !== recoverId),
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([id]) => id !== recoverId)
        ),
        loading: false,
        error: null,
      };

    case CAMPUS_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case CAMPUS_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};
