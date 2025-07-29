import { COMPANY_ACTION_TYPES } from "../actiontypes";
import { COMPANY_STATE, ACTION_COMPANY, COMPANY } from "../actions/actionCompany";

const initialState: COMPANY_STATE = {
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

const normalizeCompany = (data: any): COMPANY => ({
  id: data.id,
  name: data.name,
  address: data.address,
  website: data.website,
  email:data.email,
  mobileNo:data.mobileNo,
  officePhone:data.officePhone,
  tinNo:data.tinNo,
  businessGroupId:data.businessGroupId,
  businessGroupName:data.businessGroupName,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const companyReducer = (
  state: COMPANY_STATE = initialState,
  action: ACTION_COMPANY
): COMPANY_STATE => {
  switch (action.type) {
    case COMPANY_ACTION_TYPES.FETCH_ALL_COMPANY:
      const all = action.payload.map(normalizeCompany);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case COMPANY_ACTION_TYPES.FETCH_TRASH_COMPANY_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case COMPANY_ACTION_TYPES.FETCH_TRASH_COMPANY:
      const trash = action.payload.map(normalizeCompany);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case COMPANY_ACTION_TYPES.FETCH_COMPANY:
      const fetched = action.payload.map(normalizeCompany);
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

    case COMPANY_ACTION_TYPES.FETCH_BY_ID_COMPANY:
      const single = normalizeCompany(action.payload);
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

    case COMPANY_ACTION_TYPES.CREATE_COMPANY:
      const newCompany = normalizeCompany(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newCompany.id]: newCompany,
        },
        activeIds: [...state.activeIds, newCompany.id],
        totalCount: state.totalCount + 1,
        loading: false,
        error: null,
      };

    case COMPANY_ACTION_TYPES.UPDATE_COMPANY:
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

    case COMPANY_ACTION_TYPES.DELETE_COMPANY:
    case COMPANY_ACTION_TYPES.SINGLE_HARD_DELETE_COMPANY:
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

    case COMPANY_ACTION_TYPES.MULTIHARD_DELETE_COMPANY:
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

    case COMPANY_ACTION_TYPES.MULTISOFT_DELETE_COMPANY:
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

    case COMPANY_ACTION_TYPES.MULTI_RECOVER_COMPANY:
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

    case COMPANY_ACTION_TYPES.SINGLE_RECOVER_COMPANY:
      const recoverId = action.payload;
      const recoverCompany = state.trash[recoverId];
      return {
        ...state,
        entities: {
          ...state.entities,
          [recoverId]: recoverCompany,
        },
        activeIds: [...state.activeIds, recoverId],
        trashIds: state.trashIds.filter((id) => id !== recoverId),
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([id]) => id !== recoverId)
        ),
        loading: false,
        error: null,
      };

    case COMPANY_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case COMPANY_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};
