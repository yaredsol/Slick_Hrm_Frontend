import axios from "axios";
import { CAMPUS_STATE } from "../actions/actionCampus";
import { appUrl } from "../../AppURI";
import { userService } from "../../auth/user-services";
import { collectionQueryBuilder } from "../../collection-query/collection-query-builder";


export const campusApi = (url: string = appUrl + "Campuses") => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + "/get-paged", {
          params: collectionQueryBuilder(request),
        }),
    fetchTrashCampus: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + "/get-trash-campuses", {
          params: collectionQueryBuilder(request),
        }),
    fetchById: (id: Number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + "/get-by-id" + "/" + id),
    create: (newRecord: CAMPUS_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: CAMPUS_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + "/" + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + "/" + id),
    fetchCampus: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + "/get-name"),
    multiSoftDelete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + "/multi-delete-soft", id),
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/multi-delete-hard`, id),
    multiRecovery: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + "/multi-recevory", id),
    singleRecovery: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/single-recevory` + "/" + id),
  };
};