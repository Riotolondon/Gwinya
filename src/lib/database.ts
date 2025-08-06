import { supabase, MenuItem, Order, OrderItem, Customer } from './supabase';

// Menu Items
export const getMenuItems = async (): Promise<MenuItem[]> => {
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('is_available', true)
    .order('category', { ascending: true })
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching menu items:', error);
    throw error;
  }

  return data || [];
};

export const getMenuItemsByCategory = async (category: string): Promise<MenuItem[]> => {
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('category', category)
    .eq('is_available', true)
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching menu items by category:', error);
    throw error;
  }

  return data || [];
};

// Orders
export const createOrder = async (orderData: {
  customer_name: string;
  customer_phone: string;
  pickup_time: string;
  payment_method: string;
  special_requests?: string;
  total_amount: number;
  items: Array<{ id: string; name: string; price: number; quantity: number }>;
}): Promise<Order> => {
  // Start a transaction
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      customer_name: orderData.customer_name,
      customer_phone: orderData.customer_phone,
      pickup_time: orderData.pickup_time,
      payment_method: orderData.payment_method,
      special_requests: orderData.special_requests,
      total_amount: orderData.total_amount,
      status: 'pending',
      order_time: new Date().toISOString()
    })
    .select()
    .single();

  if (orderError) {
    console.error('Error creating order:', orderError);
    throw orderError;
  }

  // Create order items
  const orderItems = orderData.items.map(item => ({
    order_id: order.id,
    menu_item_id: item.id,
    quantity: item.quantity,
    price: item.price,
    menu_item_name: item.name
  }));

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems);

  if (itemsError) {
    console.error('Error creating order items:', itemsError);
    throw itemsError;
  }

  return order;
};

export const getOrder = async (orderId: string): Promise<Order & { items: OrderItem[] }> => {
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single();

  if (orderError) {
    console.error('Error fetching order:', orderError);
    throw orderError;
  }

  const { data: items, error: itemsError } = await supabase
    .from('order_items')
    .select('*')
    .eq('order_id', orderId);

  if (itemsError) {
    console.error('Error fetching order items:', itemsError);
    throw itemsError;
  }

  return {
    ...order,
    items: items || []
  };
};

export const updateOrderStatus = async (orderId: string, status: Order['status']): Promise<void> => {
  const { error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId);

  if (error) {
    console.error('Error updating order status:', error);
    throw error;
  }
};

// Customers
export const createOrUpdateCustomer = async (customerData: {
  name: string;
  phone: string;
  email?: string;
}): Promise<Customer> => {
  // Check if customer exists
  const { data: existingCustomer } = await supabase
    .from('customers')
    .select('*')
    .eq('phone', customerData.phone)
    .single();

  if (existingCustomer) {
    // Update existing customer
    const { data, error } = await supabase
      .from('customers')
      .update({
        name: customerData.name,
        email: customerData.email
      })
      .eq('id', existingCustomer.id)
      .select()
      .single();

    if (error) {
      console.error('Error updating customer:', error);
      throw error;
    }

    return data;
  } else {
    // Create new customer
    const { data, error } = await supabase
      .from('customers')
      .insert(customerData)
      .select()
      .single();

    if (error) {
      console.error('Error creating customer:', error);
      throw error;
    }

    return data;
  }
};

// Real-time subscriptions
export const subscribeToOrders = (callback: (order: Order) => void) => {
  return supabase
    .channel('orders')
    .on('postgres_changes', {
      event: 'INSERT',
      schema: 'public',
      table: 'orders'
    }, (payload) => {
      callback(payload.new as Order);
    })
    .subscribe();
};

export const subscribeToOrderUpdates = (orderId: string, callback: (order: Order) => void) => {
  return supabase
    .channel(`order-${orderId}`)
    .on('postgres_changes', {
      event: 'UPDATE',
      schema: 'public',
      table: 'orders',
      filter: `id=eq.${orderId}`
    }, (payload) => {
      callback(payload.new as Order);
    })
    .subscribe();
}; 