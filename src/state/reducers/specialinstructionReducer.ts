import { SPECIALINSTRUCTION_ACTION_TYPES } from "../actiontypes";
import { SPECIALINSTRUCTION_STATE, ACTION_SPECIALINSTRUCTION, SPECIALINSTRUCTION } from "../actions/actionSpecialinstraction";

const initialState: SPECIALINSTRUCTION_STATE = {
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

const normalizeSpecialInstruction = (data: any): SPECIALINSTRUCTION => ({
  id: data.id,
  instructionName: data.instructionName,
  instructionDescription: data.instructionDescription,
  companyName: data.companyName,
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const specialinstructionReducer = (
  state: SPECIALINSTRUCTION_STATE = initialState,
  action: ACTION_SPECIALINSTRUCTION
): SPECIALINSTRUCTION_STATE => {
  switch (action.type) {
    case SPECIALINSTRUCTION_ACTION_TYPES.FETCH_ALL_SPECIALINSTRUCTION:
      const all = action.payload.map(normalizeSpecialInstruction);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case SPECIALINSTRUCTION_ACTION_TYPES.FETCH_TRASH_SPECIALINSTRUCTION_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case SPECIALINSTRUCTION_ACTION_TYPES.FETCH_TRASH_SPECIALINSTRUCTIONS:
      const trash = action.payload.map(normalizeSpecialInstruction);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case SPECIALINSTRUCTION_ACTION_TYPES.FETCH_SPECIALINSTRUCTION:
      const fetched = action.payload.map(normalizeSpecialInstruction);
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

    case SPECIALINSTRUCTION_ACTION_TYPES.FETCH_BY_ID_SPECIALINSTRUCTION:
      const single = normalizeSpecialInstruction(action.payload);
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

    case SPECIALINSTRUCTION_ACTION_TYPES.CREATE_SPECIALINSTRUCTION:
      const newItem = normalizeSpecialInstruction(action.payload);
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

    case SPECIALINSTRUCTION_ACTION_TYPES.UPDATE_SPECIALINSTRUCTION:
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

    case SPECIALINSTRUCTION_ACTION_TYPES.DELETE_SPECIALINSTRUCTION:
    case SPECIALINSTRUCTION_ACTION_TYPES.SINGLE_HARD_DELETE_SPECIALINSTRUCTION:
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => key !== action.payload)
        ),
        activeIds: state.activeIds.filter((sid) => sid !== action.payload),
        totalCount: state.totalCount - 1,
        loading: false,
        error: null,
      };

    case SPECIALINSTRUCTION_ACTION_TYPES.MULTIHARD_DELETE_SPECIALINSTRUCTION:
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

    case SPECIALINSTRUCTION_ACTION_TYPES.MULTISOFT_DELETE_SPECIALINSTRUCTION:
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

    case SPECIALINSTRUCTION_ACTION_TYPES.MULTI_RECOVER_SPECIALINSTRUCTION:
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

    case SPECIALINSTRUCTION_ACTION_TYPES.SINGLE_RECOVER_SPECIALINSTRUCTION:
      const recoverId = action.payload;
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

    case SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};
