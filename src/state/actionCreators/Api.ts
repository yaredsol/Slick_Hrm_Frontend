import axios from "axios";
import { CAMPUS_STATE } from "../actions/actionCampus";
import { appUrl } from "../../AppURI";
import { userService } from "../../auth/user-services";
import { collectionQueryBuilder } from "../../collection-query/collection-query-builder";
const axiosInstance = axios.create();
axiosInstance.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${userService.token}`;
  return config;
});

export const campusApi = (url: string = appUrl + "Campuses") => ({
  fetchAll: (request: any) => axiosInstance.get(url + "/get-paged", {
    params: collectionQueryBuilder(request),
  }),
  fetchTrashCampus: (request: any) => axiosInstance.get(url + "/get-trash-campuses", {
    params: collectionQueryBuilder(request),
  }),
  fetchById: (id: number) => axiosInstance.get(`${url}/get-by-id/${id}`),
  create: (newRecord: CAMPUS_STATE) => axiosInstance.post(url, newRecord),
  update: (id: number, updatedRecord: CAMPUS_STATE) =>
    axiosInstance.put(`${url}/${id}`, updatedRecord),
  delete: (id: number) => axiosInstance.delete(`${url}/${id}`),
  fetchCampus: () => axiosInstance.get(`${url}/get-name`),
  multiSoftDelete: (ids: number[]) => axiosInstance.post(`${url}/multi-delete-soft`, { ids }),
  multiHardDelete: (ids: number[]) => axiosInstance.post(`${url}/multi-delete-hard`, { ids }),
  multiRecovery: (ids: number[]) => axiosInstance.post(`${url}/multi-recovery`, { ids }),
  singleRecovery: (id: number) => axiosInstance.post(`${url}/single-recovery/${id}`),
});
