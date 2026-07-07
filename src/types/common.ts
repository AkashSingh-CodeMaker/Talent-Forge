export type ID = string;

export type SortDirection = "asc" | "desc";

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface SearchParams {
  query?: string;
  sortBy?: string;
  sortDirection?: SortDirection;
}

export type StatusColor = "default" | "success" | "warning" | "destructive" | "info";
