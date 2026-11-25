import { request } from "./api";

export const createRide = (token, body) => request("/rides", { method: "POST", token, body });
export const listRides = async (token) => (await request("/rides", { token })).data;