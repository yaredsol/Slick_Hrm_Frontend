import { ROLE_PERMISSION_ACTION_TYPES } from "../actiontypes";
import { ROLE_PERMISSION_STATE, ACTION_ROLE_PERMISSION, ROLE_PERMISSION } from "../actions/actionRolePermission";

const initialState: ROLE_PERMISSION_STATE = {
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

const normalizeRolePermission = (data: any): ROLE_PERMISSION => ({
  id: Number(data.id),
  roleId: Number(data.roleId),
  permissionId: Number(data.permissionId),
  daysUntilHardDelete: Number(data.daysUntilHardDelete),
});

export const rolePermissionReducer = (
  state: ROLE_PERMISSION_STATE = initialState,
  action: ACTION_ROLE_PERMISSION
): ROLE_PERMISSION_STATE => {
  switch (action.type) {
    case ROLE_PERMISSION_ACTION_TYPES.FETCH_ALL_ROLE_PERMISSION:
      const all = action.payload.map(normalizeRolePermission);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case ROLE_PERMISSION_ACTION_TYPES.FETCH_TRASH_ROLE_PERMISSION_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case ROLE_PERMISSION_ACTION_TYPES.FETCH_TRASH_ROLE_PERMISSIONS:
      const trash = action.payload.map(normalizeRolePermission);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case ROLE_PERMISSION_ACTION_TYPES.FETCH_ROLE_PERMISSION:
      const fetched = action.payload.map(normalizeRolePermission);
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

    case ROLE_PERMISSION_ACTION_TYPES.FETCH_BY_ID_ROLE_PERMISSION:
      const single = normalizeRolePermission(action.payload);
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

    case ROLE_PERMISSION_ACTION_TYPES.CREATE_ROLE_PERMISSION:
      const newItem = normalizeRolePermission(action.payload);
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

    case ROLE_PERMISSION_ACTION_TYPES.UPDATE_ROLE_PERMISSION:
      const { id, updatedData } = action.payload;
      const numericId = Number(id);
      return {
        ...state,
        entities: {
          ...state.entities,
          [numericId]: {
            ...state.entities[numericId],
            ...updatedData,
          },
        },
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case ROLE_PERMISSION_ACTION_TYPES.DELETE_ROLE_PERMISSION:
    case ROLE_PERMISSION_ACTION_TYPES.SINGLE_HARD_DELETE_ROLE_PERMISSION:
      const deleteId = Number(action.payload);
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => Number(key) !== deleteId)
        ),
        activeIds: state.activeIds.filter((cid) => cid !== deleteId),
        totalCount: state.totalCount - 1,
        loading: false,
        error: null,
      };

    case ROLE_PERMISSION_ACTION_TYPES.MULTIHARD_DELETE_ROLE_PERMISSION:
      const idsToDelete = action.payload.map(Number);
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => !idsToDelete.includes(Number(key)))
        ),
        activeIds: state.activeIds.filter((id) => !idsToDelete.includes(id)),
        totalCount: state.totalCount - idsToDelete.length,
        loading: false,
        error: null,
      };

    case ROLE_PERMISSION_ACTION_TYPES.MULTISOFT_DELETE_ROLE_PERMISSION:
      const softDeleted = action.payload.map(Number);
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
          Object.entries(state.entities).filter(([id]) => !softDeleted.includes(Number(id)))
        ),
        activeIds: state.activeIds.filter((id) => !softDeleted.includes(id)),
        loading: false,
        error: null,
      };

    case ROLE_PERMISSION_ACTION_TYPES.MULTI_RECOVER_ROLE_PERMISSION:
      const recoveredIds = action.payload.map(Number);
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
          Object.entries(state.trash).filter(([id]) => !recoveredIds.includes(Number(id)))
        ),
        trashIds: state.trashIds.filter((id) => !recoveredIds.includes(id)),
        loading: false,
        error: null,
      };

    case ROLE_PERMISSION_ACTION_TYPES.SINGLE_RECOVER_ROLE_PERMISSION:
      const recoverId = Number(action.payload);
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
          Object.entries(state.trash).filter(([id]) => Number(id) !== recoverId)
        ),
        loading: false,
        error: null,
      };

    case ROLE_PERMISSION_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case ROLE_PERMISSION_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};
