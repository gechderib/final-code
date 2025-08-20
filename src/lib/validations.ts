import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export const orderItemSchema = z.object({
  name: z.string().min(1, 'Item name is required'),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
});

export const createOrderSchema = z.object({
  customer: z.string().min(1, 'Customer name is required'),
  email: z.string().email('Invalid email address'),
  status: z.enum(['pending', 'processing', 'completed', 'cancelled']),
  items: z.array(orderItemSchema).min(1, 'At least one item is required'),
});

export const orderFiltersSchema = z.object({
  status: z.enum(['pending', 'processing', 'completed', 'cancelled']).optional(),
  search: z.string().optional(),
  sortBy: z.enum(['createdDate', 'total', 'customer']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type CreateOrderFormData = z.infer<typeof createOrderSchema>;
export type OrderFiltersFormData = z.infer<typeof orderFiltersSchema>;
