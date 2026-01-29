import axios from "axios";
import { BASE_URL_EXAMPLE5 } from "./endpoints";

const axiosInstance = axios.create({
    baseURL: `${BASE_URL_EXAMPLE5}/public`,
});

// Do not enforce redirect on 401; allow public pages without token
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error)
);

export default axiosInstance;