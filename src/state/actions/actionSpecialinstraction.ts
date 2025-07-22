import { SPECIALINSTRUCTION_ACTION_TYPES } from "../actiontypes";

export interface SPECIALINSTRUCTION {
  id: string;
  instructionName: string;
  instructionDescription: string;
  companyName: string;
  daysUntilHardDelete: number;
}

export interface SPECIALINSTRUCTION_STATE {
  entities: Record<string, SPECIALINSTRUCTION>;
  trash: Record<string, SPECIALINSTRUCTION>;
  activeIds: string[];
  trashIds: string[];
  loading: boolean;
  error: string | null;
  lastUpdated?: number;
  totalCount: number;
  trashCount: number;
}

// Action interfaces
interface FetchAllAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.FETCH_ALL_SPECIALINSTRUCTION;
  payload: SPECIALINSTRUCTION[];
}

interface FetchSpecialInstructionTrashCountAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.FETCH_TRASH_SPECIALINSTRUCTION_COUNT;
  payload: number;
}

interface FetchTrashAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.FETCH_TRASH_SPECIALINSTRUCTIONS;
  payload: SPECIALINSTRUCTION[];
}

interface FetchSpecialInstructionAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.FETCH_SPECIALINSTRUCTION;
  payload: SPECIALINSTRUCTION[];
}

interface FetchByIdAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.FETCH_BY_ID_SPECIALINSTRUCTION;
  payload: SPECIALINSTRUCTION;
}

interface CreateAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.CREATE_SPECIALINSTRUCTION;
  payload: SPECIALINSTRUCTION;
}

interface UpdateAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.UPDATE_SPECIALINSTRUCTION;
  payload: {
    id: string;
    updatedData: Partial<SPECIALINSTRUCTION>;
  };
}

interface DeleteAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.DELETE_SPECIALINSTRUCTION;
  payload: string;
}

interface MultiHardDeleteAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.MULTIHARD_DELETE_SPECIALINSTRUCTION;
  payload: string[];
}

interface MultiSoftDeleteAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.MULTISOFT_DELETE_SPECIALINSTRUCTION;
  payload: string[];
}

interface MultiRecoverAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.MULTI_RECOVER_SPECIALINSTRUCTION;
  payload: string[];
}

interface SingleRecoverAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.SINGLE_RECOVER_SPECIALINSTRUCTION;
  payload: string;
}

interface SingleHardDeleteAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.SINGLE_HARD_DELETE_SPECIALINSTRUCTION;
  payload: string;
}

interface SetLoadingAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof SPECIALINSTRUCTION_ACTION_TYPES.SET_ERROR;
  payload: string | null;
}

export type ACTION_SPECIALINSTRUCTION =
  | FetchAllAction
  | FetchSpecialInstructionTrashCountAction
  | FetchTrashAction
  | FetchSpecialInstructionAction
  | FetchByIdAction
  | CreateAction
  | UpdateAction
  | DeleteAction
  | MultiHardDeleteAction
  | MultiSoftDeleteAction
  | MultiRecoverAction
  | SingleRecoverAction
  | SingleHardDeleteAction
  | SetLoadingAction
  | SetErrorAction;
