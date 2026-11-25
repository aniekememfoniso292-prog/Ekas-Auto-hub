import { request } from "./api";

export const registerUser = (body) => request("/users/register", { method: "POST", body });
export const loginUser = (body) => request("/users/login", { method: "POST", body });