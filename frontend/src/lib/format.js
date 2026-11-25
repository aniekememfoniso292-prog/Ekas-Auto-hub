// Turns a car from the backend into the text shown on cards and pages
export const carTitle = (c) => `${c.make || ""} ${c.model || c.name || ""}`.trim() || "Vehicle";

export const carMeta = (c) =>
  [c.year, c.mileage != null && `${Number(c.mileage).toLocaleString()} mi`].filter(Boolean);