import { useOrderStatistics } from '../hooks/useApi';
import { formatCurrency } from '../lib/utils';
import { TrendingUp, ShoppingCart, Clock, CheckCircle } from 'lucide-react';

export default function SummaryCards() {
  const { data: statistics, isLoading, error } = useOrderStatistics();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <p className="text-red-600">Failed to load statistics</p>
      </div>
    );
  }

  const cards = [
    {
      title: 'Total Orders',
      value: statistics?.totalOrders || 0,
      icon: ShoppingCart,
      color: 'text-blue-600 bg-blue-100',
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(statistics?.totalRevenue || 0),
      icon: TrendingUp,
      color: 'text-green-600 bg-green-100',
    },
    {
      title: 'Pending Orders',
      value: statistics?.pendingOrders || 0,
      icon: Clock,
      color: 'text-yellow-600 bg-yellow-100',
    },
    {
      title: 'Completed Orders',
      value: statistics?.completedOrders || 0,
      icon: CheckCircle,
      color: 'text-emerald-600 bg-emerald-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.title} className="card">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
