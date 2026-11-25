import { request } from "./api";

export const listCars = async () => (await request("/cars")).data;
export const getCar = async (id) => (await request(`/cars/${id}`)).data;
export const createCar = (token, body) => request("/cars", { method: "POST", token, body });
export const deleteCar = (token, id) => request(`/cars/${id}`, { method: "DELETE", token });