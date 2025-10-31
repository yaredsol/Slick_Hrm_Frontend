import axios from "axios";
import { FUELTYPE } from "../actions/actionFuelType";
import { CARCOLOR } from "../actions/actionCarColor";
import { CARBRAND } from "../actions/actionCarBrand";
import { CARDRIVETYPE } from "../actions/actionCarDriveType";
import { CARBODYTYPE } from "../actions/actionCarBodyType";
import { COMPANY } from "../actions/actionCompany";
import { AUTH_STATE } from "../actions/actionAuth";
import { appUrl } from "../../AppURI";
import { userService } from "../../auth/user-services";
import { collectionQueryBuilder } from "../../collection-query/collection-query-builder";
import { fetchCarColor } from "./carColorActions";
import { fetchCarDriveType } from "./carDriveTypeActions";
import { BUSINESSGROUP } from "../actions/actionBusinessGroup";
import { BRANCH } from "../actions/actionBranch";
import { CUSTOMER } from "../actions/actionCustomer"
import { CAR } from "../actions/actionCar";
import { SUPPLIER } from "../actions/actionSupplier";
import { TASKACTION } from "../actions/actionTaskAction";
import { TASKCONTROLLER } from "../actions/actionTaskController";
import { PERMISSION } from "../actions/actionPermisson";
import { CONTROLLERACTION } from "../actions/actionControllerAction";
import { TRANSPORT_PERFORMA } from "../actions/actionTransportPerforma";
import { TERM_AND_CONDITION } from "../actions/actionTerm&Condition";
import { CANCELLATION_POLICY } from "../actions/actionCancellationPolicy";
import {PAYMENT_REQUEST_SETTLEMENT} from "../actions/actionPaymentRequestSettlement";
import { CARPERFORMA } from "../actions/actionCarPerforma";
import { PAYMENTMETHOD } from "../actions/actionPaymentmethod";
import { SPECIALINSTRUCTION } from "../actions/actionSpecialinstraction";
import {ROLE} from "../actions/actionRole"
import {ROLE_PERMISSION} from "../actions/actionRolePermission"
import { SUPPLIERTYPE } from "../actions/actionSupplierType";
import { COMPANY_ACCOUNT } from "../actions/actioncompanyaccount";
import { EMPLOYEE } from "../actions/actionEmployee";
import { PAYMENT_REQUEST } from "../actions/actionPaymentRequest";
import { GRN } from "../actions/actionGRN";
import {CAR_SALE} from "../actions/actionCarSale";
import { CARRIER } from '../actions/actionCarrier';
import { RTGS } from '../actions/actionRtgs';
import { LOAN } from '../actions/actionLoan';
import { BANK_STATEMENT } from '../actions/actionBankStatement';
import {PAYMENT_COLLECTION } from '../actions/actionPaymentCollection'
import { fetchPaymentCollection } from "./paymentcollectionActions";
// ✅ Create instance with credentials
const axiosInstance = axios.create({
  withCredentials: true, // this ensures cookies (HttpOnly) are sent
});
export const carBodyTypeApi = (url: string = appUrl + "CarBodyType") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-carbodytype", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: CARBODYTYPE) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<CARBODYTYPE>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchCarBodyType: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});
export const businessGroupApi = (url: string = appUrl + "BusinessGroup") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-businessgroups", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: BUSINESSGROUP) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<BUSINESSGROUP>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchBusinessGroup: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});
export const carColorApi = (url: string = appUrl + "CarColor") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-carcolors", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: CARCOLOR) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<CARCOLOR>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchCarColor: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});
export const carBrandApi = (url: string = appUrl + "CarBrand") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-carbrands", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: CARBRAND) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<CARBRAND>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchCarBrand: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

export const branchApi = (url: string = appUrl + "Branch") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-branches", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
   fetchByCompanyId: (companyId: string) =>
    axiosInstance.get(`${url}/by-company/${companyId}`), // <-- new method
  create: (data: BRANCH) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<BRANCH>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchBranch: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

export const carDriveTypeApi = (url: string = appUrl + "CarDriveType") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>axiosInstance.get(url + "/get-trash-carcolors", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: CARDRIVETYPE) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<CARDRIVETYPE>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchCarDriveType: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});
export const fuelTypeApi = (url: string = appUrl + "FuelType") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-fueltype", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: FUELTYPE) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<FUELTYPE>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchFuelType: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

export const companyApi = (url: string = appUrl + "Company") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-compaines", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
    // ✅ create using FormData
  create: (data: FormData) =>
    axiosInstance.post(url + "/add", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  // ✅ update using FormData
  update: (id: string, data: FormData) =>
    axiosInstance.put(`${url}/update/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchCompany: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

export const authApi = (url: string = appUrl + "Authentication") => ({
  login: (credentials: { email: string; password: string }) =>
    axiosInstance.post(`${url}/login`, credentials),

  register: (data: AUTH_STATE) =>
    axiosInstance.post(`${url}/register`, data),

  verifyEmail: (token: string) =>
    axiosInstance.post(`${url}/verify-email`, { token }),

  logout: () => axiosInstance.post(`${url}/logout`),

  forgotPassword: (email: string) =>
    axiosInstance.post(`${url}/forgot-password`, { email }),

  resetPassword: (token: string, password: string, confirmPassword: string) =>
    axiosInstance.post(`${url}/reset-password`, { token, password, confirmPassword }),
});

export const customerApi = (url: string = appUrl + "Customer") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-customers", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: CUSTOMER) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<CUSTOMER>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchCustomer: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

export const carApi = (url: string = appUrl + "Car") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),

  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),

  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-cars", {
      params: collectionQueryBuilder(request),
    }),

  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),

  create: (data: CAR) => axiosInstance.post(url + "/add", data),

  update: (id: string, data: Partial<CAR>) =>
    axiosInstance.put(`${url}/update`, data),

  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),

  fetchCar: () => axiosInstance.get(`${url}/get-name`),

  multiSoftDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-soft-delete`, ids),

  multiHardDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-hard-delete`, ids),

  multiRecovery: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-recovery`, ids),

  singleRecovery: (id: string) =>
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),

  singleHardDelete: (id: string) =>
    axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});


export const supplierApi = (
  url: string = appUrl + "Supplier"
) => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),

  getTrashCount: () =>
    axiosInstance.get<{ count: number }>(`${url}/deleted-count`),

  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-suppliers", {
      params: collectionQueryBuilder(request),
    }),

  fetchById: (id: string) =>
    axiosInstance.get(`${url}/get-by-id/${id}`),

  create: (data: SUPPLIER) =>
    axiosInstance.post(url + "/add", data),

  update: (id: string, data: Partial<SUPPLIER>) =>
    axiosInstance.put(`${url}/update`, data),

  delete: (id: string) =>
    axiosInstance.delete(`${url}/delete/${id}`),

  fetchSupplier: () =>
    axiosInstance.get(`${url}/get-name`),

  multiSoftDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-soft-delete`, ids),

  multiHardDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-hard-delete`, ids),

  multiRecovery: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-recovery`, ids),

  singleRecovery: (id: string) =>
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),

  singleHardDelete: (id: string) =>
    axiosInstance.delete(`${url}/hard-delete`, {
      params: { id },
    }),
});



export const supplierTypeApi = (
  url: string = appUrl + "SupplierType"
) => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),

  getTrashCount: () =>
    axiosInstance.get<{ count: number }>(`${url}/deleted-count`),

  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-suppliertypes", {
      params: collectionQueryBuilder(request),
    }),

  fetchById: (id: string) =>
    axiosInstance.get(`${url}/get-by-id/${id}`),

  create: (data: SUPPLIERTYPE) =>
    axiosInstance.post(url + "/add", data),

  update: (id: string, data: Partial<SUPPLIERTYPE>) =>
    axiosInstance.put(`${url}/update`, data),

  delete: (id: string) =>
    axiosInstance.delete(`${url}/delete/${id}`),

  fetchSupplierType: () =>
    axiosInstance.get(`${url}/get-name`),

  multiSoftDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-soft-delete`, ids),

  multiHardDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-hard-delete`, ids),

  multiRecovery: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-recovery`, ids),

  singleRecovery: (id: string) =>
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),

  singleHardDelete: (id: string) =>
    axiosInstance.delete(`${url}/hard-delete`, {
      params: { id },
    }),
});


export const taskActionApi = (url: string = appUrl + "TaskAction") => ({
  fetchAll: () => axiosInstance.get(`${url}/all`),
  fetchById: (id: string) => axiosInstance.get(`${url}/${id}`),
});


export const taskControllerApi = (url: string = appUrl + "TaskController") => ({
  fetchAll: () => axiosInstance.get(`${url}/all`),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
});


export const permissionActionApi = (url: string = appUrl + "Permission") => ({
  fetchAll: () => axiosInstance.get(`${url}/all`),
  fetchById: (id: string) => axiosInstance.get(`${url}/${id}`),
});

export const controllerActionApi = (url: string = appUrl + "ControllerAction") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/${id}`)
});

//transport performa 
export const transportPerformaApi = (url: string = appUrl + "TransportPerforma") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),

  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),

  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash", {
      params: collectionQueryBuilder(request),
    }),

  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
 create: (data: TRANSPORT_PERFORMA) => axiosInstance.post(url + "/add", data),
  
  update: (id: string, data: Partial<TRANSPORT_PERFORMA>) =>
    axiosInstance.put(`${url}/update`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),

  fetchTransportPerforma: () => axiosInstance.get(`${url}/get-name`),

  multiSoftDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-soft-delete`, ids),

  multiHardDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-hard-delete`, ids),

  multiRecovery: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-recovery`, ids),

  singleRecovery: (id: string) =>
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),

  singleHardDelete: (id: string) =>
    axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

//

export const termAndConditionApi = (
  url: string = appUrl + "TermAndCondition"
) => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),

  getTrashCount: () =>
    axiosInstance.get<{ count: number }>(`${url}/deleted-count`),

  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-TermAndCondition", {
      params: collectionQueryBuilder(request),
    }),

  fetchById: (id: string) =>
    axiosInstance.get(`${url}/get-by-id/${id}`),

  create: (data: TERM_AND_CONDITION) =>
    axiosInstance.post(url + "/add", data),

  update: (id: string, data: Partial<TERM_AND_CONDITION>) =>
    axiosInstance.put(`${url}/update`, data),

  delete: (id: string) =>
    axiosInstance.delete(`${url}/delete/${id}`),

  fetchTermAndCondition: () =>
    axiosInstance.get(`${url}/get-name`),

  multiSoftDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-soft-delete`, ids),

  multiHardDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-hard-delete`, ids),

  multiRecovery: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-recovery`, ids),

  singleRecovery: (id: string) =>
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),

  singleHardDelete: (id: string) =>
    axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});



export const CancilationPolicyApi = (url: string = appUrl + "CancilationPolicy") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),

  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),

  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-cancilationpolicy", {
      params: collectionQueryBuilder(request),
    }),

  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),

  create: (data: CANCELLATION_POLICY) =>
    axiosInstance.post(url + "/add", data),

  update: (id: string, data: Partial<CANCELLATION_POLICY>) =>
    axiosInstance.put(`${url}/update`, data),

  delete: (id: string) =>
    axiosInstance.delete(`${url}/delete/${id}`),

  fetchCancellationPolicy: () =>
    axiosInstance.get(`${url}/get-name`),

  multiSoftDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-soft-delete`, ids),

  multiHardDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-hard-delete`, ids),

  multiRecovery: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-recovery`, ids),

  singleRecovery: (id: string) =>
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),

  singleHardDelete: (id: string) =>
    axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});


export const carperformaApi = (url: string = appUrl + "CarPerforma") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-cars", {
      params: collectionQueryBuilder(request),
    }),
  
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  
  create: (data: CARPERFORMA) => axiosInstance.post(url + "/add", data),
  
  // update: (id: string, data: Partial<CARPERFORMA>) => 
  //   axiosInstance.put(`${url}/update`, data),
   update: (id: string, data: Partial<CARPERFORMA>) =>
    axiosInstance.put(`${url}/update`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  
  fetchCarPerforma: () => axiosInstance.get(`${url}/get-name`),
  
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  
  singleRecovery: (id: string) => 
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  
  singleHardDelete: (id: string) => 
    axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

export const paymentMethodApi = (url: string = appUrl + "PaymentMethod") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-paymentmethods", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: PAYMENTMETHOD) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<PAYMENTMETHOD>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchPaymentMethod: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});



export const specialInstructionApi = (
  url: string = appUrl + "Specialinstruction"
) => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),

  getTrashCount: () =>
    axiosInstance.get<{ count: number }>(`${url}/deleted-count`),

  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-specialInstryction", {
      params: collectionQueryBuilder(request),
    }),

  fetchById: (id: string) =>
    axiosInstance.get(`${url}/get-by-id/${id}`),

  create: (data: SPECIALINSTRUCTION) =>
    axiosInstance.post(url + "/add", data),

  update: (id: string, data: Partial<SPECIALINSTRUCTION>) =>
    axiosInstance.put(`${url}/update`, data),

  delete: (id: string) =>
    axiosInstance.delete(`${url}/delete/${id}`),

  fetchSpecialInstruction: () =>
    axiosInstance.get(`${url}/get-name`),

  multiSoftDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-soft-delete`, ids),

  multiHardDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-hard-delete`, ids),

  multiRecovery: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-recovery`, ids),

  singleRecovery: (id: string) =>
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),

  singleHardDelete: (id: string) =>
    axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});



export const roleApi = (url: string = appUrl + "Role") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
   addRolePermissions: (data: { roleId: string; permissionIds: string[] }) =>
    axiosInstance.post(`${url}/add-role-permissions`, data),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-role", {
      params: collectionQueryBuilder(request),
    }),
  removeRolePermission:
  (id: string) => axiosInstance.delete(`${url}/remove-role-permission`, { params: { id } }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: ROLE) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<ROLE>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchRole: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});


export const rolePermissionApi = (url: string = appUrl + "RolePermision") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),

  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),

  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-role-permissions", {
      params: collectionQueryBuilder(request),
    }),

  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),

  create: (data: ROLE_PERMISSION) => axiosInstance.post(url + "/add", data),

  update: (id: string, data: Partial<ROLE_PERMISSION>) => axiosInstance.put(`${url}/update`, data),

  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),

  fetchRolePermission: () => axiosInstance.get(`${url}/get-name`),

  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),

  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),

  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),

  singleRecovery: (id: string) =>
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),

  singleHardDelete: (id: string) =>
    axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

export const companyAccountApi = (url: string = appUrl + "CompanyAccount") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  
  fetchTrash: (request: any) => 
    axiosInstance.get(url + "/get-trash-company-accounts", {
      params: collectionQueryBuilder(request),
    }),
  
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  fetchByCompanyId: (id: string) => axiosInstance.get(`${url}/get-by-company-id/${id}`),
  
  create: (data: COMPANY_ACCOUNT) => axiosInstance.post(url + "/add", data),
  
  update: (id: string, data: Partial<COMPANY_ACCOUNT>) => 
    axiosInstance.put(`${url}/update`, data),
  
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  
  fetch: () => axiosInstance.get(`${url}/get-name`),
  
  multiSoftDelete: (ids: string[]) => 
    axiosInstance.post(`${url}/multi-soft-delete`, ids),
  
  multiHardDelete: (ids: string[]) => 
    axiosInstance.post(`${url}/multi-hard-delete`, ids),
  
  multiRecover: (ids: string[]) => 
    axiosInstance.post(`${url}/multi-recovery`, ids),
  
  singleRecover: (id: string) => 
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  
  singleHardDelete: (id: string) => 
    axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});


export const employeeApi = (url: string = appUrl + "Authentication") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-user", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: () => axiosInstance.get(`${url}/getByToken`),
  create: (data: EMPLOYEE) => axiosInstance.post(url + "/create", data),
  update: (id: string, data: Partial<EMPLOYEE>) => axiosInstance.put(`${url}/update`, data),
  updateProfile: (data: FormData) =>
    axiosInstance.post(`${url}/uploadProfilePicture`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchemployee: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});


export const notificationApi = (
  url: string = appUrl + "Notification"
) => ({
  getNotifications: () => axiosInstance.get(`${url}/user-notifications`),
  getUnreadCount: () => axiosInstance.get(`${url}/unread-count`),
  markAsRead: (notificationId: string) => 
    axiosInstance.put(`${url}/mark-read/${notificationId}`),
  markAllAsRead: (ids: string[]) => 
    axiosInstance.put(`${url}/mark-multiple-read`,ids),
});
export const paymentRequestSettlementApi = (url: string = appUrl + "PaymentRequestSettlement") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-settlements", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: PAYMENT_REQUEST_SETTLEMENT) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<PAYMENT_REQUEST_SETTLEMENT>) => 
    axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchPaymentRequestSettlement: () => axiosInstance.get(`${url}/get-summary`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } })
  });

  
export const paymentRequestApi = (url: string = appUrl + "PaymentRequest") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-paymentRequests", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: PAYMENT_REQUEST) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<PAYMENT_REQUEST>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchPaymentRequest: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});


export const grnApi = (url: string = appUrl + "GRN") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
 fetchAvailableItems: (carId: string) =>
  axiosInstance.get(url + `/AvailableItems/${carId}`),
  fetchAvailableItemsOnly: (carId: string) =>
  axiosInstance.get(url + `/AvailableItemsOnly/${carId}`),

  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: FormData) =>
    axiosInstance.post(`${url}/add`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
     
  update: (id: string, data: FormData) =>
    axiosInstance.put(`${url}/update`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchGrnList: () => axiosInstance.get(`${url}/all`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),

});

export const carsaleApi = (url: string = appUrl + "carSales") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-carsales", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: CAR_SALE) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<CAR_SALE>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchCarsale: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

export const carrierApi = (url: string = appUrl + "Carrier") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-carriers", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: CARRIER) => axiosInstance.post(url + "/add", data),
  update: (id: string, data: Partial<CARRIER>) => axiosInstance.put(`${url}/update`, data),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchCarrier: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});


export const paymentCollectionApi = (
  url: string = appUrl + "PaymentCollection"
) => ({
  fetchAll: () => axiosInstance.get(`${url}/all`),
  fetchPaymentCollection: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () =>
    axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-payment-collections", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  
  fetchByTransportPerforma: (transportPerformaId: string) => 
    axiosInstance.get(`${url}/by-transport-performa/${transportPerformaId}`),
    
  fetchByCarSales: (carSalesId: string) => 
    axiosInstance.get(`${url}/by-car-sales/${carSalesId}`),
    
  fetchByCarPerforma: (carPerformaId: string) => 
    axiosInstance.get(`${url}/by-car-performa/${carPerformaId}`),


  create: (data: FormData) =>
    axiosInstance.post(url + "/add", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  update: (id: string, data: FormData) =>
    axiosInstance.put(`${url}/update/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  multiSoftDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) =>
    axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) =>
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) =>
    axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});



export const dashboardApi = (
  url: string = appUrl + "Dashboard"
) => ({
  getApprovedTransportPerformas: () => axiosInstance.get(`${url}/approved-transport-performas`),
  getClientApprovedTransportPerformas: () => axiosInstance.get(`${url}/client-approved-transport-performas`),
  getClientApprovedCarPerformas: () => axiosInstance.get(`${url}/client-approved-car-performas`),
  getClientApprovedCarSales: () => axiosInstance.get(`${url}/client-approved-car-sales`),
  getUsersCount: () => axiosInstance.get(`${url}/users-count`),
  getCustomersCount: () => axiosInstance.get(`${url}/customers-count`),
  getGRNStatistics: () => axiosInstance.get(`${url}/grn-statistics`),
  getCarSalesAmount: () => axiosInstance.get(`${url}/car-sales-amount`),
  getTransportSalesAmount: () => axiosInstance.get(`${url}/transport-sales-amount`),
  getBranchSales: () => axiosInstance.get(`${url}/branch-sales`),
});


export const loanApi = (url: string = appUrl + "Loan") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: FormData) =>
    axiosInstance.post(url + "/add", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
    update: (id: string, data: FormData) =>
    axiosInstance.put(`${url}/update/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchLoan: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

export const rtgsApi = (url: string = appUrl + "RTGS") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-rtgs", {
      params: collectionQueryBuilder(request),
    }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
   create: (data: FormData) =>
    axiosInstance.post(url + "/add", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
    update: (id: string, data: FormData) =>
    axiosInstance.put(`${url}/update/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
    delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchRTGS: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),
  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),
  singleRecovery: (id: string) => axiosInstance.put(`${url}/recover`, null, { params: { id } }),
  singleHardDelete: (id: string) => axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});

export const bankStatementApi = (url: string = appUrl + "BankStatement") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),

  getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),

  fetchTrash: (request: any) =>
    axiosInstance.get(url + "/get-trash-bank-statements", {
      params: collectionQueryBuilder(request),
    }),

  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),

  create: (data: BANK_STATEMENT) => axiosInstance.post(url + "/add", data),

  update: (id: string, data: Partial<BANK_STATEMENT>) => axiosInstance.put(`${url}/update`, data),

  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),

  fetchBankStatement: () => axiosInstance.get(`${url}/get-name`),

  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`, ids),

  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-hard-delete`, ids),

  multiRecovery: (ids: string[]) => axiosInstance.post(`${url}/multi-recovery`, ids),

  singleRecovery: (id: string) =>
    axiosInstance.put(`${url}/recover`, null, { params: { id } }),

  singleHardDelete: (id: string) =>
    axiosInstance.delete(`${url}/hard-delete`, { params: { id } }),
});