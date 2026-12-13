export type InventoryState = "loading" | "ready" | "error";
export type FuelType =
  | "petrol"
  | "diesel"
  | "electric"
  | "hybrid"
  | "plugInHybrid"
  | "hydrogen"
  | "lpg"
  | "cng"
  | "other";
export type SortType = "newest" | "price-up" | "price-down" | "yearAsc" | "yearDesc";

export interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}