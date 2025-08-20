
import type { Customer } from '../types';

interface CustomerListProps {
  customers: Customer[];
}

export default function CustomerList({ customers }: CustomerListProps) {
  return (
    <div className="space-y-4">
      {customers.map((customer) => (
        <div key={customer.id} className="card">
          <h3 className="text-lg font-medium text-gray-900">{customer.name}</h3>
          <p className="text-gray-600">{customer.email}</p>
          <p className="text-gray-500">{customer.phone}</p>
        </div>
      ))}
    </div>
  );
}
