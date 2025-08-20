import { useParams, useNavigate, Link } from 'react-router-dom';
import { useOrder, useUpdateOrder, useDeleteOrder } from '../hooks/useApi';
import { formatCurrency, formatDate, getStatusColor } from '../lib/utils';
import Loader from '../components/Loader';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Mail, 
  Calendar, 
  DollarSign,
  Package
} from 'lucide-react';
import { useState } from 'react';

export default function OrderDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [newStatus, setNewStatus] = useState<string>('');

  const { data: order, isLoading, error } = useOrder(id!);
  const updateOrderMutation = useUpdateOrder();
  const deleteOrderMutation = useDeleteOrder();

  const handleStatusUpdate = () => {
    if (newStatus && order) {
      updateOrderMutation.mutate(
        { 
          id: order.id.toString(), 
          data: { status: newStatus as any } 
        },
        {
          onSuccess: () => {
            setIsEditing(false);
            setNewStatus('');
          },
        }
      );
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      deleteOrderMutation.mutate(id!, {
        onSuccess: () => {
          navigate('/orders');
        },
      });
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  if (error || !order) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Link
            to="/orders"
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-500"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Orders</span>
          </Link>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-md p-6 text-center">
          <p className="text-red-600">Order not found or failed to load.</p>
          <Link
            to="/orders"
            className="mt-4 btn-primary inline-flex"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/orders"
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-500"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Orders</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            Order #{order.id}
          </h1>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              setIsEditing(!isEditing);
              setNewStatus(order.status);
            }}
            className="btn-secondary flex items-center space-x-2"
          >
            <Edit className="h-4 w-4" />
            <span>Edit Status</span>
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center space-x-2"
            disabled={deleteOrderMutation.isPending}
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Order Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer Information */}
        <div className="card">
          <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center space-x-2">
            <Mail className="h-5 w-5" />
            <span>Customer Information</span>
          </h2>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-500">Name</label>
              <p className="text-gray-900">{order.customer}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Email</label>
              <p className="text-gray-900">{order.email}</p>
            </div>
          </div>
        </div>

        {/* Order Status */}
        <div className="card">
          <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center space-x-2">
            <Package className="h-5 w-5" />
            <span>Order Status</span>
          </h2>
          <div className="space-y-3">
            {isEditing ? (
              <div>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="input"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <div className="flex items-center space-x-2 mt-2">
                  <button
                    onClick={handleStatusUpdate}
                    disabled={updateOrderMutation.isPending}
                    className="btn-primary text-sm disabled:opacity-50"
                  >
                    {updateOrderMutation.isPending ? 'Updating...' : 'Update'}
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="btn-secondary text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            )}
          </div>
        </div>

        {/* Order Dates */}
        <div className="card">
          <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Order Dates</span>
          </h2>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-500">Created</label>
              <p className="text-gray-900">{formatDate(order.createdDate)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Last Updated</label>
              <p className="text-gray-900">{formatDate(order.updatedDate)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center space-x-2">
          <Package className="h-5 w-5" />
          <span>Order Items</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Item Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quantity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Subtotal
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {order.items.map((item, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(item.price)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(item.quantity * item.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Total */}
      <div className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-gray-900 flex items-center space-x-2">
            <DollarSign className="h-5 w-5" />
            <span>Order Total</span>
          </h2>
          <span className="text-3xl font-bold text-blue-600">
            {formatCurrency(order.total)}
          </span>
        </div>
      </div>

      {/* Loading States */}
      {updateOrderMutation.isPending && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
            <span>Updating order...</span>
          </div>
        </div>
      )}

      {deleteOrderMutation.isPending && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-600"></div>
            <span>Deleting order...</span>
          </div>
        </div>
      )}
    </div>
  );
}
