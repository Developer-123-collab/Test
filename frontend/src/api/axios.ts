import { Api } from "./Api";

const api = new Api();

api.instance.interceptors.request.use((config) => {
  config.baseURL = window.API_URL;
  config.headers["Cache-Control"] = "no-cache, no-store, must-revalidate";
  config.headers.Pragma = "no-cache";
  config.headers.Expires = "0";
  return config;
});

export default api;
