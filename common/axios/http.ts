import axios, { AxiosInstance } from "axios";
import { config } from "common/config/config";
import { LocalName } from "common/cookie/_enums";
import { getLocal } from "common/storage/storageHook";
// const Axios: AxiosInstance = axios.create({
//   baseURL: config.Url.BACKEND_URL,
//   headers: {
//     "Access-Control-Allow-Origin": "*",
//     "Content-Type": "application/json",
//   },
// });

// Axios.defaults.withCredentials = true; // cookie - д бга бүх зүйлийг rest service рүү дамжуулах тохиргоо
axios.defaults.baseURL = config.Url.NEXT_PUBLIC_BACKEND_URL;
const token = getLocal(LocalName.TOKEN);

if (token) {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`;
}
export default axios;
