import axios from "axios";

export const api = axios.create({
    baseURL: import.meta.env.VITE_SERVER_ORIGIN,
    withCredentials: true,
    responseType: "json",
    timeout: 15000,
    headers: { Accept: "application/json", "Content-Type": "application/json" }
});
