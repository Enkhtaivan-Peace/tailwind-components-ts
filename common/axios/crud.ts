import axios from "./http";
import { config } from "common/config/config";

async function getModel(restUrl: string) {
  const response = await axios.get(restUrl);
  return response.data;
}

async function getModels(restUrl: string) {
  const response = await axios.get(restUrl);
  return response.data;
}

async function postModel(restUrl: string, newModel: any) {
  const response = await axios({
    method: "post",
    data: newModel,
    url: restUrl,
  });
  return response.data;
}

async function putModel(restUrl: string, editedModel: any) {
  const response = await axios.put(restUrl, editedModel);
  return response.data;
}

async function deleteModel(restUrl: string) {
  const response = await axios.delete(restUrl);
  return response.data;
}

export { getModel, getModels, postModel, putModel, deleteModel };
