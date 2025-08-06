import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MenuItem, Order } from '../lib/supabase';
import { getMenuItems, createOrder, getOrder, createOrUpdateCustomer } from '../lib/database';

interface DatabaseContextType {
  menuItems: MenuItem[];
  loading: boolean;
  error: string | null;
  fetchMenuItems: () => Promise<void>;
  submitOrder: (orderData: any) => Promise<Order>;
  getOrderById: (orderId: string) => Promise<Order & { items: any[] }>;
  createCustomer: (customerData: any) => Promise<any>;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
};

interface DatabaseProviderProps {
  children: ReactNode;
}

export const DatabaseProvider: React.FC<DatabaseProviderProps> = ({ children }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMenuItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await getMenuItems();
      setMenuItems(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch menu items');
      console.error('Error fetching menu items:', err);
    } finally {
      setLoading(false);
    }
  };

  const submitOrder = async (orderData: any): Promise<Order> => {
    setLoading(true);
    setError(null);
    try {
      // Create or update customer
      await createCustomer({
        name: orderData.customerName,
        phone: orderData.customerPhone
      });

      // Create order
      const order = await createOrder({
        customer_name: orderData.customerName,
        customer_phone: orderData.customerPhone,
        pickup_time: orderData.pickupTime,
        payment_method: orderData.paymentMethod,
        special_requests: orderData.specialRequests,
        total_amount: orderData.totalAmount,
        items: orderData.items
      });

      return order;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit order');
      console.error('Error submitting order:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getOrderById = async (orderId: string): Promise<Order & { items: any[] }> => {
    setLoading(true);
    setError(null);
    try {
      const order = await getOrder(orderId);
      return order;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch order');
      console.error('Error fetching order:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createCustomer = async (customerData: any) => {
    try {
      const customer = await createOrUpdateCustomer(customerData);
      return customer;
    } catch (err) {
      console.error('Error creating customer:', err);
      throw err;
    }
  };

  // Load menu items on component mount
  useEffect(() => {
    fetchMenuItems();
  }, []);

  const value: DatabaseContextType = {
    menuItems,
    loading,
    error,
    fetchMenuItems,
    submitOrder,
    getOrderById,
    createCustomer
  };

  return (
    <DatabaseContext.Provider value={value}>
      {children}
    </DatabaseContext.Provider>
  );
}; 