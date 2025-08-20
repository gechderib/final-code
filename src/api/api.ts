import type { Order, Customer, User, CreateOrderFormData, OrderFilters } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

// Generic fetch function with error handling
async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);
    throw error;
  }
}

// Orders API
export async function fetchOrders(filters?: OrderFilters): Promise<Order[]> {
  let endpoint = '/orders';
  const params = new URLSearchParams();

  if (filters?.status) {
    params.append('status', filters.status);
  }
  if (filters?.search) {
    params.append('q', filters.search);
  }
  if (filters?.sortBy) {
    params.append('_sort', filters.sortBy);
    params.append('_order', filters.sortOrder || 'desc');
  }

  if (params.toString()) {
    endpoint += `?${params.toString()}`;
  }

  return apiRequest<Order[]>(endpoint);
}

export async function fetchOrderById(id: string): Promise<Order> {
  return apiRequest<Order>(`/orders/${id}`);
}

export async function createOrder(orderData: CreateOrderFormData): Promise<Order> {
  console.log('API: Creating order with data:', orderData);
  
  const newOrder = {
    ...orderData,
    id: Date.now().toString(), // Generate string ID from timestamp
    createdDate: new Date().toISOString(),
    updatedDate: new Date().toISOString(),
  };

  console.log('API: Sending order data:', newOrder);

  try {
    const result = await apiRequest<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(newOrder),
    });
    console.log('API: Order created successfully:', result);
    return result;
  } catch (error) {
    console.error('API: Failed to create order:', error);
    throw error;
  }
}

export async function updateOrder(id: string, orderData: Partial<Order>): Promise<Order> {
  const updatedOrder = {
    ...orderData,
    updatedDate: new Date().toISOString(),
  };

  return apiRequest<Order>(`/orders/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updatedOrder),
  });
}

export async function deleteOrder(id: string): Promise<void> {
  return apiRequest<void>(`/orders/${id}`, {
    method: 'DELETE',
  });
}

// Customers API
export async function fetchCustomers(): Promise<Customer[]> {
  return apiRequest<Customer[]>('/customers');
}

export async function fetchCustomerById(id: string): Promise<Customer> {
  return apiRequest<Customer>(`/customers/${id}`);
}

// Users API
export async function authenticateUser(username: string, password: string): Promise<User | null> {
  const users = await apiRequest<User[]>('/users');
  const user = users.find(u => u.username === username && u.password === password);
  return user || null;
}

// Statistics API
export async function fetchOrderStatistics() {
  const orders = await fetchOrders();
  
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const completedOrders = orders.filter(order => order.status === 'completed').length;

  return {
    totalOrders,
    totalRevenue,
    pendingOrders,
    completedOrders,
  };
}
