import { CAR_ACTION_TYPES } from "../actiontypes";
import { CAR_STATE, ACTION_CAR, CAR } from "../actions/actionCar";

const initialState: CAR_STATE = {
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

const normalizeCar = (data: any): CAR => ({
  id: data.id,
  carName: data.carName,
  carShortName: data.carShortName,
  CarBodyTypeId: data.carBodyTypeId,
  CarBrandId: data.carBrandId,
  CarColorId: data.carColorId,
  CarDriveTypeId: data.carDriveTypeId,
  FuelTypeId: data.fuelTypeId,
  carBodyTypeName:data.carBodyTypeName,
  brandName: data.brandName,
  colorName: data.colorName,
  driveTypeName: data.driveTypeName,
  fuelTypeName: data.fuelTypeName,
  engineDescription: data.engineDescription || "",
  batteryCapacity: data.batteryCapacity || "",
  batteryFuelRange: data.batteryFuelRange || "",
  topSpeed: data.topSpeed || "",
  year: data.year || "",
  transmission: data.transmission || "",
  noOfSeat: data.noOfSeat || "",
  otherSpec: data.otherSpec || "",
  daysUntilHardDelete: data.daysUntilHardDelete,
});

export const carReducer = (
  state: CAR_STATE = initialState,
  action: ACTION_CAR
): CAR_STATE => {
  switch (action.type) {
    case CAR_ACTION_TYPES.FETCH_ALL_CAR:
      const all = action.payload.map(normalizeCar);
      return {
        ...state,
        entities: all.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        activeIds: all.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
        totalCount: all.length,
      };

    case CAR_ACTION_TYPES.FETCH_TRASH_CAR_COUNT:
      return {
        ...state,
        trashCount: action.payload,
        loading: false,
        error: null,
      };

    case CAR_ACTION_TYPES.FETCH_TRASH_CARS:
      const trash = action.payload.map(normalizeCar);
      return {
        ...state,
        trash: trash.reduce((acc, item) => ({ ...acc, [item.id]: item }), {}),
        trashIds: trash.map((item) => item.id),
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      };

    case CAR_ACTION_TYPES.FETCH_CAR:
      const fetched = action.payload.map(normalizeCar);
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

    case CAR_ACTION_TYPES.FETCH_BY_ID_CAR:
      const single = normalizeCar(action.payload);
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

    case CAR_ACTION_TYPES.CREATE_CAR:
      const newItem = normalizeCar(action.payload);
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

    case CAR_ACTION_TYPES.UPDATE_CAR:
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

    case CAR_ACTION_TYPES.DELETE_CAR:
    case CAR_ACTION_TYPES.SINGLE_HARD_DELETE_CAR:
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

    case CAR_ACTION_TYPES.MULTIHARD_DELETE_CAR:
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

    case CAR_ACTION_TYPES.MULTISOFT_DELETE_CAR:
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

    case CAR_ACTION_TYPES.MULTI_RECOVER_CAR:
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

    case CAR_ACTION_TYPES.SINGLE_RECOVER_CAR:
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

    case CAR_ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case CAR_ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};