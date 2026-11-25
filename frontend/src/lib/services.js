import { request } from "./api";

export const listServices = async () => (await request("/services")).data;