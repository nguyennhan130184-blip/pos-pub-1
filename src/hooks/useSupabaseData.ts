import { useState, useEffect } from 'react';
import { supabaseHelpers } from '../lib/supabase';
import { MenuItem, Staff, TableOrder, Order } from '../types';

// Hook để quản lý products từ Supabase (renamed from menu items)
export const useProducts = () => {
  const [products, setProducts] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await supabaseHelpers.getProducts();
      
      // Convert Supabase data to app format
      const convertedProducts: MenuItem[] = data.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price || undefined,
        category: item.categories?.name === 'Đồ uống' ? 'drinks' : 
                 item.categories?.name === 'Món chính' ? 'food' : 'snacks',
        description: item.description || undefined,
        variants: item.product_variants?.map(variant => ({
          id: variant.id,
          name: variant.name,
          price: variant.price,
          description: variant.description || undefined
        }))
      }));
      
      setProducts(convertedProducts);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const createProduct = async (item: Omit<MenuItem, 'id'>) => {
    try {
      const newItem = await supabaseHelpers.createProduct({
        name: item.name,
        description: item.description || null,
        price: item.price || null,
        category: item.category,
        is_active: true
      });

      // Add variants if any
      if (item.variants && item.variants.length > 0) {
        // TODO: Add variants creation logic
      }

      await fetchProducts(); // Refresh list
      return newItem;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to create product');
    }
  };

  const updateProduct = async (id: string, updates: Partial<MenuItem>) => {
    try {
      await supabaseHelpers.updateProduct(id, {
        name: updates.name,
        description: updates.description || null,
        price: updates.price || null,
        category: updates.category
      });

      await fetchProducts(); // Refresh list
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update product');
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await supabaseHelpers.deleteProduct(id);
      await fetchProducts(); // Refresh list
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to delete product');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
    refetch: fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct
  };
};

// Alias for backward compatibility
export const useMenuItems = useProducts;

// Hook để quản lý staff từ Supabase
export const useStaff = () => {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const data = await supabaseHelpers.getStaff();
      
      // Convert Supabase data to app format
      const convertedStaff: Staff[] = data.map(member => ({
        id: member.id,
        name: member.name,
        role: member.role,
        phone: member.phone || '',
        email: member.email || '',
        salary: member.salary,
        startDate: new Date(member.start_date),
        isActive: member.is_active
      }));
      
      setStaff(convertedStaff);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch staff');
    } finally {
      setLoading(false);
    }
  };

  const createStaff = async (staffData: Omit<Staff, 'id'>) => {
    try {
      await supabaseHelpers.createStaff({
        name: staffData.name,
        role: staffData.role,
        phone: staffData.phone || null,
        email: staffData.email || null,
        salary: staffData.salary,
        start_date: staffData.startDate.toISOString().split('T')[0],
        is_active: staffData.isActive
      });

      await fetchStaff(); // Refresh list
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to create staff member');
    }
  };

  const updateStaff = async (id: string, updates: Partial<Staff>) => {
    try {
      await supabaseHelpers.updateStaff(id, {
        name: updates.name,
        role: updates.role,
        phone: updates.phone || null,
        email: updates.email || null,
        salary: updates.salary,
        start_date: updates.startDate?.toISOString().split('T')[0],
        is_active: updates.isActive
      });

      await fetchStaff(); // Refresh list
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update staff member');
    }
  };

  const deleteStaff = async (id: string) => {
    try {
      await supabaseHelpers.deleteStaff(id);
      await fetchStaff(); // Refresh list
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to delete staff member');
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  return {
    staff,
    loading,
    error,
    refetch: fetchStaff,
    createStaff,
    updateStaff,
    deleteStaff
  };
};

// Hook để quản lý orders từ Supabase
export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await supabaseHelpers.getOrders();
      
      // Convert Supabase data to app format
      const convertedOrders: Order[] = data.map(order => ({
        id: order.id,
        tableNumber: order.table_number,
        items: order.order_items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          category: 'food', // Default category, should be fetched from products
          quantity: item.quantity
        })),
        total: order.total_amount,
        status: order.status,
        createdAt: new Date(order.created_at),
        confirmedAt: order.confirmed_at ? new Date(order.confirmed_at) : undefined
      }));
      
      setOrders(convertedOrders);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async (tableNumber: number, items: any[]) => {
    try {
      const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const taxAmount = Math.round(subtotal * 0.1);
      const totalAmount = subtotal + taxAmount;

      const order = await supabaseHelpers.createOrder({
        table_number: tableNumber,
        status: 'draft',
        subtotal,
        tax_amount: taxAmount,
        total_amount: totalAmount
      });

      // Add order items
      const orderItems = items.map(item => ({
        product_id: item.id,
        variant_id: item.variantId || null,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        subtotal: item.price * item.quantity
      }));

      await supabaseHelpers.addOrderItems(order.id, orderItems);
      await fetchOrders(); // Refresh list
      
      return order;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to create order');
    }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      await supabaseHelpers.updateOrderStatus(orderId, status);
      await fetchOrders(); // Refresh list
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update order status');
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return {
    orders,
    loading,
    error,
    refetch: fetchOrders,
    createOrder,
    updateOrderStatus
  };
};

// Hook để quản lý tables từ Supabase
export const useTables = () => {
  const [tables, setTables] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTables = async () => {
    try {
      setLoading(true);
      const data = await supabaseHelpers.getTables();
      setTables(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch tables');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTables();
  }, []);

  return {
    tables,
    loading,
    error,
    refetch: fetchTables
  };
};