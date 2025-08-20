import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { useCreateOrder } from '../hooks/useApi';
import { createOrderSchema } from '../lib/validations';
import type { CreateOrderFormData } from '../lib/validations';
import { Plus, Trash2, Save } from 'lucide-react';

export default function CreateOrder() {
  const navigate = useNavigate();
  const createOrderMutation = useCreateOrder();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CreateOrderFormData>({
    resolver: zodResolver(createOrderSchema),
    defaultValues: {
      status: 'pending',
      items: [{ name: '', quantity: 1, price: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  const watchedItems = watch('items');
  const total = watchedItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);

  const onSubmit = async (data: CreateOrderFormData) => {
    console.log('Form submitted with data:', data);
    
    const orderData = {
      ...data,
      total,
    };

    console.log('Order data to be sent:', orderData);

    createOrderMutation.mutate(orderData, {
      onSuccess: (result) => {
        console.log('Order created successfully:', result);
        navigate('/orders');
      },
      onError: (error) => {
        console.error('Failed to create order:', error);
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Create New Order</h1>
        <button
          type="button"
          onClick={() => navigate('/orders')}
          className="btn-secondary"
        >
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Customer Information */}
        <div className="card">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Customer Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="customer" className="block text-sm font-medium text-gray-700">
                Customer Name *
              </label>
              <input
                {...register('customer')}
                type="text"
                className="mt-1 input"
                placeholder="Enter customer name"
              />
              {errors.customer && (
                <p className="mt-1 text-sm text-red-600">{errors.customer.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address *
              </label>
              <input
                {...register('email')}
                type="email"
                className="mt-1 input"
                placeholder="Enter email address"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
              Status *
            </label>
            <select {...register('status')} className="mt-1 input">
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            {errors.status && (
              <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
            )}
          </div>
        </div>

        {/* Order Items */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-gray-900">Order Items</h2>
            <button
              type="button"
              onClick={() => append({ name: '', quantity: 1, price: 0 })}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Add Item</span>
            </button>
          </div>

          <div className="space-y-4">
            {fields.map((field, index) => (
              <div key={field.id} className="border border-gray-200 rounded-md p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-700">Item {index + 1}</h3>
                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Item Name *
                    </label>
                    <input
                      {...register(`items.${index}.name`)}
                      type="text"
                      className="mt-1 input"
                      placeholder="Enter item name"
                    />
                    {errors.items?.[index]?.name && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.items[index]?.name?.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Quantity *
                    </label>
                    <input
                      {...register(`items.${index}.quantity`, { valueAsNumber: true })}
                      type="number"
                      min="1"
                      className="mt-1 input"
                      placeholder="1"
                    />
                    {errors.items?.[index]?.quantity && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.items[index]?.quantity?.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Price ($) *
                    </label>
                    <input
                      {...register(`items.${index}.price`, { valueAsNumber: true })}
                      type="number"
                      min="0"
                      step="0.01"
                      className="mt-1 input"
                      placeholder="0.00"
                    />
                    {errors.items?.[index]?.price && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.items[index]?.price?.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {errors.items && (
            <p className="mt-2 text-sm text-red-600">{errors.items.message}</p>
          )}
        </div>

        {/* Order Summary */}
        <div className="card">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
          <div className="bg-gray-50 rounded-md p-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium text-gray-900">Total:</span>
              <span className="text-2xl font-bold text-blue-600">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/orders')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={createOrderMutation.isPending}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {createOrderMutation.isPending ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{createOrderMutation.isPending ? 'Creating...' : 'Create Order'}</span>
          </button>
        </div>

        {/* Error Display */}
        {createOrderMutation.error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-600">
              Failed to create order. Please try again.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}