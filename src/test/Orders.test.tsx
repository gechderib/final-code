import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Orders from '../pages/Orders';
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock the API
const mockOrders = [
  {
    id: 1,
    customer: 'Getachew Derib',
    email: 'gechderib@gmail.com',
    status: 'completed' as const,
    total: 299.99,
    items: [{ name: 'Product A', quantity: 2, price: 149.99 }],
    createdDate: '2024-01-15T10:30:00Z',
    updatedDate: '2024-01-16T14:20:00Z',
  },
  {
    id: 2,
    customer: 'Solomon Kassahun',
    email: 'solomon@gmail.com',
    status: 'pending' as const,
    total: 459.50,
    items: [{ name: 'Product B', quantity: 1, price: 459.50 }],
    createdDate: '2024-01-18T09:15:00Z',
    updatedDate: '2024-01-18T09:15:00Z',
  },
];

vi.mock('../hooks/useApi', () => ({
  useOrders: vi.fn(() => ({
    data: mockOrders,
    isLoading: false,
    error: null,
    refetch: vi.fn(),
  })),
  useDeleteOrder: vi.fn(() => ({
    mutate: vi.fn(),
    isPending: false,
  })),
}));

// Mock react-router-dom
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useSearchParams: vi.fn(() => [
      new URLSearchParams(),
      vi.fn(),
    ]),
  };
});

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
      mutations: {
        retry: false,
      },
    },
  });

const renderWithProviders = (component: React.ReactElement) => {
  const testQueryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={testQueryClient}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </QueryClientProvider>
  );
};

describe('Orders Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders orders page with correct title and actions', () => {
    renderWithProviders(<Orders />);
    
    expect(screen.getByText('Orders')).toBeInTheDocument();
    expect(screen.getByText('Create Order')).toBeInTheDocument();
    expect(screen.getByText('Refresh')).toBeInTheDocument();
  });

  it('displays filter controls', () => {
    renderWithProviders(<Orders />);
    
    expect(screen.getByPlaceholderText('Search customers...')).toBeInTheDocument();
    expect(screen.getByDisplayValue('All Statuses')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Created Date')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Descending')).toBeInTheDocument();
    expect(screen.getByText('Clear Filters')).toBeInTheDocument();
  });

  it('displays orders in table format', () => {
    renderWithProviders(<Orders />);
    
    // Check table headers
    expect(screen.getByText('Order ID')).toBeInTheDocument();
    expect(screen.getByText('Customer')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('Total')).toBeInTheDocument();
    // Use a more specific query for the column header
    expect(screen.getByRole('columnheader', { name: 'Created Date' })).toBeInTheDocument();
    expect(screen.getByText('Actions')).toBeInTheDocument();
    
    // Check order data
    expect(screen.getByText('#1')).toBeInTheDocument();
    expect(screen.getByText('Getachew Derib')).toBeInTheDocument();
    expect(screen.getByText('gechderib@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('completed')).toBeInTheDocument();
    expect(screen.getByText('$299.99')).toBeInTheDocument();
    
    expect(screen.getByText('#2')).toBeInTheDocument();
    expect(screen.getByText('Solomon Kassahun')).toBeInTheDocument();
    expect(screen.getByText('solomon@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('pending')).toBeInTheDocument();
    expect(screen.getByText('$459.50')).toBeInTheDocument();
  });

  it('shows correct results count', () => {
    renderWithProviders(<Orders />);
    
    expect(screen.getByText('2 orders found')).toBeInTheDocument();
  });

  it('filters orders by status', () => {
    renderWithProviders(<Orders />);
    
    const statusFilter = screen.getByDisplayValue('All Statuses');
    fireEvent.change(statusFilter, { target: { value: 'pending' } });
    
    expect(statusFilter).toHaveValue('pending');
  });

  it('searches orders by customer name', async () => {
    renderWithProviders(<Orders />);
    
    const searchInput = screen.getByPlaceholderText('Search customers...');
    fireEvent.change(searchInput, { target: { value: 'Getachew' } });

    expect(searchInput).toHaveValue('Getachew');

    // Wait for debounced search
    await waitFor(() => {
      // The search would trigger a new API call with filters
    }, { timeout: 500 });
  });

  it('clears all filters when clear button is clicked', () => {
    renderWithProviders(<Orders />);
    
    const statusFilter = screen.getByDisplayValue('All Statuses');
    const clearButton = screen.getByText('Clear Filters');
    
    // Set a filter
    fireEvent.change(statusFilter, { target: { value: 'pending' } });
    
    // Clear filters
    fireEvent.click(clearButton);
    
    // Should reset to default values
    expect(statusFilter).toHaveValue('');
  });

  it('changes sort order', () => {
    renderWithProviders(<Orders />);
    
    const sortOrderSelect = screen.getByDisplayValue('Descending');
    fireEvent.change(sortOrderSelect, { target: { value: 'asc' } });
    
    expect(sortOrderSelect).toHaveValue('asc');
  });
});
