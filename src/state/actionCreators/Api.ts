import axios from "axios";
import { BUSINESSGROUP } from "../actions/actionBusinessGroup";
import { AUTH_STATE } from "../actions/actionAuth";
import { appUrl } from "../../AppURI";
import { collectionQueryBuilder } from "../../collection-query/collection-query-builder";
// ✅ Create instance with credentials
const axiosInstance = axios.create({
  withCredentials: true, // this ensures cookies (HttpOnly) are sent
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

