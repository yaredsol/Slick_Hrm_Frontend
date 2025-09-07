import { EMPLOYEE_ACTION_TYPES } from "../actiontypes";
import { EMPLOYEE_STATE, ACTION_EMPLOYEE, EMPLOYEE } from "../actions/actionEmployee";

const initialState: EMPLOYEE_STATE = {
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

const normalizeEmployee = (data: any): EMPLOYEE => ({
  id: data.id,
  firstName: data.firstName,
  lastName: data.lastName,
  email: data.email,
  branchId:data.branchId,
  phoneNumber: data.phoneNumber,
  password: data.password,
  confirmPassword: data.confirmPassword,
  userName: data.userName,
  dateofBirth: data.dateofBirth,
  position: data.position,
  companyId: data.companyId,
  roleName:data.roleName,
  companyName: data.companyName,
  branchName:data.branchName,
  roleId: data.roleId,                 
  employementIdNumber: data.employementIdNumber,
  tinNumber: data.tinNumber,
  daysUntilHardDelete: data.daysUntilHardDelete ?? 30,
  isActive:data.isActive,
});

export const employeeReducer = (
  state: EMPLOYEE_STATE = initialState,
  action: ACTION_EMPLOYEE
): EMPLOYEE_STATE => {
  switch (action.type) {
    case EMPLOYEE_ACTION_TYPES.FETCH_ALL_EMPLOYEE: {
      const allEmployees = action.payload.map(normalizeEmployee);
      return {
        ...state,
        entities: allEmployees.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: allEmployees.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: allEmployees.length,
      };
    }

    case EMPLOYEE_ACTION_TYPES.FETCH_TRASH_EMPLOYEE_COUNT: {
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };
    }

    case EMPLOYEE_ACTION_TYPES.FETCH_TRASH_EMPLOYEES: {
      const trashEmployees = action.payload.map(normalizeEmployee);
      return {
        ...state,
        trash: trashEmployees.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trashEmployees.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    case EMPLOYEE_ACTION_TYPES.FETCH_EMPLOYEE: {
      const fetchedEmployees = action.payload.map(normalizeEmployee);
      return {
        ...state,
        entities: {
          ...state.entities,
          ...fetchedEmployees.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        },
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    case EMPLOYEE_ACTION_TYPES.FETCH_BY_ID_EMPLOYEE: {
      const singleEmployee = normalizeEmployee(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [singleEmployee.id]: singleEmployee,
        },
        activeIds: state.activeIds.includes(singleEmployee.id)
          ? state.activeIds
          : [...state.activeIds, singleEmployee.id],
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    case EMPLOYEE_ACTION_TYPES.CREATE_EMPLOYEE: {
      const newEmployee = normalizeEmployee(action.payload);
      return {
        ...state,
        entities: {
          ...state.entities,
          [newEmployee.id]: newEmployee,
        },
        activeIds: [...state.activeIds, newEmployee.id],
        totalCount: state.totalCount + 1,
        loading: false,
        error: null,
      };
    }

    case EMPLOYEE_ACTION_TYPES.UPDATE_EMPLOYEE: {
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
    }

    case EMPLOYEE_ACTION_TYPES.DELETE_EMPLOYEE:
    case EMPLOYEE_ACTION_TYPES.SINGLE_HARD_DELETE_EMPLOYEE: {
      const idToDelete = action.payload;
      return {
        ...state,
        entities: Object.fromEntries(
          Object.entries(state.entities).filter(([key]) => key !== idToDelete)
        ),
        activeIds: state.activeIds.filter((cid) => cid !== idToDelete),
        totalCount: state.totalCount - 1,
        loading: false,
        error: null,
      };
    }

    case EMPLOYEE_ACTION_TYPES.MULTIHARD_DELETE_EMPLOYEE: {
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
    }

    case EMPLOYEE_ACTION_TYPES.MULTISOFT_DELETE_EMPLOYEE: {
      const softDeleted = action.payload;
      const newTrash = softDeleted.reduce(
        (acc, id) => ({ ...acc, [id]: state.entities[id] }),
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
    }

    case EMPLOYEE_ACTION_TYPES.MULTI_RECOVER_EMPLOYEE: {
      const recoveredIds = action.payload;
      const recovered = recoveredIds.reduce(
        (acc, id) => ({ ...acc, [id]: state.trash[id] }),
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
    }

    case EMPLOYEE_ACTION_TYPES.SINGLE_RECOVER_EMPLOYEE: {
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
    }

    case EMPLOYEE_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case EMPLOYEE_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};
