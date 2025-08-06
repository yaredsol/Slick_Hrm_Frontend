import { ROLE_ACTION_TYPES } from "../actiontypes";
import { ROLE_STATE, ACTION_ROLE, ROLE } from "../actions/actionRole";

const initialState: ROLE_STATE = {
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

const normalizeRole = (data: any): ROLE => ({
  id: data.id,
  roleName: data.roleName,
  roleDescription: data.roleDescription,
  permissionIds: data.permissionIds,
   permissions: data.permissions,
  daysUntilHardDelete: data.daysUntilHardDelete, 
});

export const roleReducer = (
  state: ROLE_STATE = initialState,
  action: ACTION_ROLE
): ROLE_STATE => {
  switch (action.type) {
    case ROLE_ACTION_TYPES.FETCH_ALL_ROLE:
      const all = action.payload.map(normalizeRole);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };
    case ROLE_ACTION_TYPES.FETCH_TRASH_ROLE_COUNT:
      return {
        ...state,
        trashCount: action.payload, // Assuming payload is the count number
        loading: false,
        error: null,
      };
    case ROLE_ACTION_TYPES.FETCH_TRASH_ROLES:
      const trash = action.payload.map(normalizeRole);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case ROLE_ACTION_TYPES.FETCH_ROLE:
      const fetched = action.payload.map(normalizeRole);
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

    case ROLE_ACTION_TYPES.FETCH_BY_ID_ROLE:
      const single = normalizeRole(action.payload);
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

    case ROLE_ACTION_TYPES.CREATE_ROLE:
      const newRole = normalizeRole(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newRole.id]: newRole,
        },
        activeIds: [...state.activeIds, newRole.id],
        totalCount: state.totalCount + 1,
        loading: false,
        error: null,
      };

    case ROLE_ACTION_TYPES.UPDATE_ROLE:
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

    case ROLE_ACTION_TYPES.DELETE_ROLE:
    case ROLE_ACTION_TYPES.SINGLE_HARD_DELETE_ROLE:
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

    case ROLE_ACTION_TYPES.MULTIHARD_DELETE_ROLE:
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

    case ROLE_ACTION_TYPES.MULTISOFT_DELETE_ROLE:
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

    case ROLE_ACTION_TYPES.MULTI_RECOVER_ROLE:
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

    case ROLE_ACTION_TYPES.SINGLE_RECOVER_ROLE:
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

    case ROLE_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case ROLE_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case ROLE_ACTION_TYPES.ADD_ROLE_PERMISSIONS: {
        const { roleId, permissionIds } = action.payload;

        const existingRole = state.entities[roleId];
        if (!existingRole) return state; // safeguard

        return {
          ...state,
          entities: {
            ...state.entities,
            [roleId]: {
              ...existingRole,
              permissionIds: [...new Set([...existingRole.permissionIds, ...permissionIds])], // avoid duplicates
            },
          },
          loading: false,
          error: null,
          lastUpdated: Date.now(),
        };
      };
    // In your role reducer
    case ROLE_ACTION_TYPES.REMOVE_ROLE_PERMISSION:
      const { roleId, permissionId } = action.payload;
      return {
        ...state,
        entities: {
          ...state.entities,
          [roleId]: {
            ...state.entities[roleId],
            permissions: state.entities[roleId].permissions?.filter(
              perm => perm.permissionId !== permissionId
            ),
            permissionIds: state.entities[roleId].permissionIds?.filter(
              id => id !== permissionId
            ),
          },
        },
      };
    default:
      return state;
  }
};
