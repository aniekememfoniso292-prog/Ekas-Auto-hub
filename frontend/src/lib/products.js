import { request } from "./api";

export const listProducts = async () => (await request("/products")).data;
export const getProduct = async (id) => (await request(`/products/${id}`)).data;