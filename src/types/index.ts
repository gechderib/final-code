export interface Order {
  id: string;
  customer: string;
  email: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  total: number;
  items: OrderItem[];
  createdDate: string;
  updatedDate: string;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}

export interface LoginFormData {
  username: string;
  password: string;
}

export interface CreateOrderFormData {
  customer: string;
  email: string;
  status: Order['status'];
  total: number;
  items: OrderItem[];
}

export interface OrderFilters {
  status?: Order['status'];
  search?: string;
  sortBy?: 'createdDate' | 'total' | 'customer';
  sortOrder?: 'asc' | 'desc';
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
