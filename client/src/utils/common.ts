import ICar from "../types/models";

export const formatNum = (value: number) =>
  new Intl.NumberFormat("bg-BG").format(value);

// Допълнителна функционалност за преглед на автомобил — без промяна на съществуващите URL адреси.
export const getCarImageUrl = (image: ICar["image"]) => {
  if (!image || typeof image !== "string") return null;
  if (/^https?:\/\//i.test(image)) return image;
  if (image.startsWith("/uploads/")) return `${import.meta.env.VITE_SERVER_URL}${image}`;
  if (image.startsWith("/public/cars/")) return `${import.meta.env.VITE_SERVER_URL}${image}`;
  return `${import.meta.env.VITE_SERVER_URL}/public/cars/${image}`;
};

export const getCarImages = (car: ICar) => {
  if (!car) return [];
  const all = Array.isArray(car.images) ? car.images : [];
  const values = all.length ? all : car.image ? [car.image] : [];
  return values.map(getCarImageUrl).filter(Boolean) as string[];
};
