import { RTGS_ACTION_TYPES } from "../actiontypes";
import { RTGS_STATE, ACTION_RTGS, RTGS } from "../actions/actionRtgs";

const initialState: RTGS_STATE = {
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

const normalizeRTGS = (data: any): RTGS => ({
  id: data.id,
  fromCompanyAccountId: data.fromCompanyAccountId,
  toCompanyAccountId: data.toCompanyAccountId,
  fromCompanyAccountName:data.fromCompanyAccountName,
  toCompanyAccountName:data.toCompanyAccountName,
  rtgsNumber:data.rtgsNumber,
  amount: data.amount,
  status: data.status,
  sleepAttachment: data.sleepAttachment,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const rtgsReducer = (
  state: RTGS_STATE = initialState,
  action: ACTION_RTGS
): RTGS_STATE => {
  switch (action.type) {
    case RTGS_ACTION_TYPES.FETCH_ALL_RTGS:
      const all = (action.payload as RTGS[]).map(normalizeRTGS);
      return {
        ...state,
        entities: all.reduce((acc: Record<string, RTGS>, item: RTGS) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item: RTGS) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case RTGS_ACTION_TYPES.FETCH_TRASH_RTGS_COUNT:
      return {
        ...state,
        trashCount: action.payload as number,
        loading: false,
        error: null,
      };

    case RTGS_ACTION_TYPES.FETCH_TRASH_RTGS:
      const trash = (action.payload as RTGS[]).map(normalizeRTGS);
      return {
        ...state,
        trash: trash.reduce((acc: Record<string, RTGS>, item: RTGS) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item: RTGS) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case RTGS_ACTION_TYPES.FETCH_RTGS:
      const fetched = (action.payload as RTGS[]).map(normalizeRTGS);
      return {
        ...state,
        entities: {
          ...state.entities,
          ...fetched.reduce((acc: Record<string, RTGS>, item: RTGS) => ({ ...acc, [item.id]: item }), {}),
        },
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case RTGS_ACTION_TYPES.FETCH_BY_ID_RTGS:
      const single = normalizeRTGS(action.payload as RTGS);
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

    case RTGS_ACTION_TYPES.CREATE_RTGS:
      const newItem = normalizeRTGS(action.payload as RTGS);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newItem.id]: newItem,
        },
        activeIds: [...state.activeIds, newItem.id],
        totalCount: state.totalCount + 1,
        loading: false,
        error: null,
      };

    case RTGS_ACTION_TYPES.UPDATE_RTGS:
      const { id, updatedData } = action.payload as { id: string; updatedData: Partial<RTGS> };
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

    case RTGS_ACTION_TYPES.DELETE_RTGS:
    case RTGS_ACTION_TYPES.SINGLE_HARD_DELETE_RTGS:
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => key !== (action.payload as string))
        ),
        activeIds: state.activeIds.filter((cid) => cid !== (action.payload as string)),
        totalCount: state.totalCount - 1,
        loading: false,
        error: null,
      };

    case RTGS_ACTION_TYPES.MULTIHARD_DELETE_RTGS:
      const idsToDelete = action.payload as string[];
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

    case RTGS_ACTION_TYPES.MULTISOFT_DELETE_RTGS:
      const softDeleted = action.payload as string[];
      const newTrash = softDeleted.reduce(
        (acc: Record<string, RTGS>, id: string) => ({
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

    case RTGS_ACTION_TYPES.MULTI_RECOVER_RTGS:
      const recoveredIds = action.payload as string[];
      const recovered = recoveredIds.reduce(
        (acc: Record<string, RTGS>, id: string) => ({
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

    case RTGS_ACTION_TYPES.SINGLE_RECOVER_RTGS:
      const recoverId = action.payload as string;
      const recoverItem = state.trash[recoverId];
      return {
        ...state,
        entities: {
          ...state.entities,
          [recoverId]: recoverItem,
        },
        activeIds: [...state.activeIds, recoverId],
        trashIds: state.trashIds.filter((id) => id !== recoverId),
        trash: Object.fromEntries(
          Object.entries(state.trash).filter(([id]) => id !== recoverId)
        ),
        loading: false,
        error: null,
      };

    case RTGS_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload as boolean,
      };

    case RTGS_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload as string | null,
        loading: false,
      };

    default:
      return state;
  }
};