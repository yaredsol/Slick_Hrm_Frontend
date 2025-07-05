import axios from "axios";
import { CAMPUS } from "../actions/actionCampus";
import { AUTH_STATE } from "../actions/actionAuth";
import { appUrl } from "../../AppURI";
import { userService } from "../../auth/user-services";
import { collectionQueryBuilder } from "../../collection-query/collection-query-builder";
// ✅ Create instance with credentials
const axiosInstance = axios.create({
  withCredentials: true, // this ensures cookies (HttpOnly) are sent
});
export const campusApi = (url: string = appUrl + "Campus") => ({
  fetchAll: (request: any) =>
    axiosInstance.get(url + "/get-paged", {
      params: collectionQueryBuilder(request),
    }),
 getTrashCount: () => axiosInstance.get<{ count: number }>(`${url}/deleted-count`),
  fetchTrashCampus: (request: any) => axiosInstance.get(url + "/get-trash-campuses", {
      params: collectionQueryBuilder(request),
  }),
  fetchById: (id: string) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (data: CAMPUS) => axiosInstance.post(url+"/add", data), 
  update: (id: string, data: Partial<CAMPUS>) => axiosInstance.put(`${url}/update`, data), 
  delete: (id: string) => axiosInstance.delete(`${url}/delete/${id}`),
  fetchCampus: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-soft-delete`,ids),
  multiHardDelete: (ids: string[]) => axiosInstance.post(`${url}/multi-delete-hard`,ids),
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
