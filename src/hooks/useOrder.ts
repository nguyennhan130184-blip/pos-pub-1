import { useState } from 'react';
import { MenuItem, OrderItem } from '../types';

export const useOrder = () => {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [tableNumber, setTableNumber] = useState(1);

  const addToOrder = (menuItem: MenuItem) => {
    setOrderItems(current => {
      const existingItem = current.find(item => item.id === menuItem.id);
      
      if (existingItem) {
        return current.map(item =>
          item.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...current, { ...menuItem, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
      return;
    }

    setOrderItems(current =>
      current.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeItem = (itemId: string) => {
    setOrderItems(current => current.filter(item => item.id !== itemId));
  };

  const clearOrder = () => {
    setOrderItems([]);
  };

  const checkout = () => {
    // In a real app, this would send the order to backend
    alert(`Đã gửi đơn hàng cho bàn ${tableNumber}!\nTổng: ${getTotalAmount().toLocaleString('vi-VN')}đ`);
    clearOrder();
  };

  const getTotalAmount = () => {
    const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    return subtotal + tax;
  };

  return {
    orderItems,
    tableNumber,
    setTableNumber,
    addToOrder,
    updateQuantity,
    removeItem,
    clearOrder,
    checkout,
    getTotalAmount
  };
};