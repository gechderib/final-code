import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useOrders, useDeleteOrder } from '../hooks/useApi';
import OrderTable from '../components/OrderTable';
import Loader from '../components/Loader';
import { debounce } from '../lib/utils';
import { Search, Filter, Plus, RefreshCw } from 'lucide-react';
import type { OrderFilters } from '../types';

export default function Orders() {
  const [searchParams, setSearchParams] = useSearchParams();
  const deleteOrderMutation = useDeleteOrder();

  // Initialize filters from URL parameters
  const [filters, setFilters] = useState<OrderFilters>({
    status: searchParams.get('status') as OrderFilters['status'] || undefined,
    search: searchParams.get('search') || undefined,
    sortBy: searchParams.get('sortBy') as OrderFilters['sortBy'] || 'createdDate',
    sortOrder: searchParams.get('sortOrder') as OrderFilters['sortOrder'] || 'desc',
  });

  const { data: orders, isLoading, error, refetch } = useOrders(filters);

  // Debounced search function
  const debouncedSearch = debounce((searchTerm: string) => {
    updateFilters({ search: searchTerm || undefined });
  }, 300);

  // Update URL when filters change
  const updateFilters = (newFilters: Partial<OrderFilters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);

    // Update URL parameters
    const params = new URLSearchParams();
    Object.entries(updatedFilters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value.toString());
      }
    });
    setSearchParams(params);
  };

  const handleDelete = async (orderId: string) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      deleteOrderMutation.mutate(orderId);
    }
  };

  const clearFilters = () => {
    setFilters({
      sortBy: 'createdDate',
      sortOrder: 'desc',
    });
    setSearchParams({});
  };

  if (error) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-600">Failed to load orders. Please try again.</p>
          <button
            onClick={() => refetch()}
            className="mt-2 btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => refetch()}
            className="btn-secondary flex items-center space-x-2"
            disabled={isLoading}
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <Link
            to="/create-order"
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Create Order</span>
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search customers..."
              className="input pl-10"
              defaultValue={filters.search || ''}
              onChange={(e) => debouncedSearch(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <select
            value={filters.status || ''}
            onChange={(e) => updateFilters({ status: e.target.value as OrderFilters['status'] || undefined })}
            className="input"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          {/* Sort By */}
          <select
            value={filters.sortBy || 'createdDate'}
            onChange={(e) => updateFilters({ sortBy: e.target.value as OrderFilters['sortBy'] })}
            className="input"
          >
            <option value="createdDate">Created Date</option>
            <option value="total">Total Amount</option>
            <option value="customer">Customer Name</option>
          </select>

          {/* Sort Order */}
          <div className="flex items-center space-x-2">
            <select
              value={filters.sortOrder || 'desc'}
              onChange={(e) => updateFilters({ sortOrder: e.target.value as OrderFilters['sortOrder'] })}
              className="input"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
            <button
              onClick={clearFilters}
              className="btn-secondary whitespace-nowrap"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>
          {orders ? `${orders.length} order${orders.length !== 1 ? 's' : ''} found` : ''}
        </span>
        {(filters.status || filters.search) && (
          <span className="flex items-center space-x-1">
            <Filter className="h-4 w-4" />
            <span>Filters applied</span>
          </span>
        )}
      </div>

      {/* Orders Table */}
      {isLoading ? (
        <Loader />
      ) : (
        <OrderTable 
          orders={orders || []} 
          onDelete={handleDelete}
        />
      )}

      {/* Delete Loading State */}
      {deleteOrderMutation.isPending && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
            <span>Deleting order...</span>
          </div>
        </div>
      )}
    </div>
  );
}