import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  fetchOrders, 
  fetchOrderById, 
  createOrder, 
  updateOrder, 
  deleteOrder,
  fetchCustomers,
  fetchOrderStatistics,
  authenticateUser
} from '../api/api';
import type { Order, CreateOrderFormData, OrderFilters } from '../types';

// Orders hooks
export function useOrders(filters?: OrderFilters) {
  return useQuery({
    queryKey: ['orders', filters],
    queryFn: () => fetchOrders(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => fetchOrderById(id),
    enabled: !!id,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['statistics'] });
    },
  });
}

export function useUpdateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Order> }) => 
      updateOrder(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['order', id] });
      queryClient.invalidateQueries({ queryKey: ['statistics'] });
    },
  });
}

export function useDeleteOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['statistics'] });
    },
  });
}

// Customers hooks
export function useCustomers() {
  return useQuery({
    queryKey: ['customers'],
    queryFn: fetchCustomers,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

// Statistics hooks
export function useOrderStatistics() {
  return useQuery({
    queryKey: ['statistics'],
    queryFn: fetchOrderStatistics,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

// Authentication hooks
export function useAuth() {
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: ({ username, password }: { username: string; password: string }) =>
      authenticateUser(username, password),
    onSuccess: (user) => {
      if (user) {
        localStorage.setItem('auth', JSON.stringify(user));
        queryClient.setQueryData(['user'], user);
      }
    },
  });

  const logout = () => {
    localStorage.removeItem('auth');
    queryClient.setQueryData(['user'], null);
    queryClient.clear();
  };

  const getCurrentUser = () => {
    const user = localStorage.getItem('auth');
    return user ? JSON.parse(user) : null;
  };

  return {
    login: loginMutation.mutate,
    logout,
    getCurrentUser,
    isLoading: loginMutation.isPending,
    error: loginMutation.error,
    isSuccess: loginMutation.isSuccess,
  };
}
