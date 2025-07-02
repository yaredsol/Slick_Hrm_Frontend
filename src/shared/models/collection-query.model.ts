export interface FilterItem {
  field: string;
  operator: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'contains' | 'in';
  value: any;
}
export interface SortOption {
  field: string;
  order: 'asc' | 'desc';
}
export interface CollectionQuery {
  pageNumber: number;
  pageSize: number;
  filters?: FilterItem[];
  search?: string;
  sort?: SortOption;
  includes?: string[]; // for relation loading
}
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
    details?: any;
  };
  timestamp: string;
}