import { useState } from 'react';
import { MenuItem, OrderItem, TableOrder, TabType, MenuVariant } from '../types';

export const useTableOrders = () => {
  const [tables, setTables] = useState<TableOrder[]>([]);
  const [confirmedOrders, setConfirmedOrders] = useState<Order[]>([]);
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('tables');

  const getTableOrder = (tableNumber: number): OrderItem[] => {
    const table = tables.find(t => t.tableNumber === tableNumber);
    return table ? table.items : [];
  };

  const addToOrder = (menuItem: MenuItem, tableNumber: number, variantId?: string) => {
    // Create order item from menu item and variant
    const createOrderItem = (item: MenuItem, variant?: MenuVariant): OrderItem => {
      if (variant) {
        return {
          id: `${item.id}-${variant.id}`,
          name: `${item.name} - ${variant.name}`,
          price: variant.price,
          category: item.category,
          description: variant.description || item.description,
          variantId: variant.id,
          variantName: variant.name,
          quantity: 1
        };
      } else {
        return {
          id: item.id,
          name: item.name,
          price: item.price || 0,
          category: item.category,
          description: item.description,
          quantity: 1
        };
      }
    };

    const variant = variantId ? menuItem.variants?.find(v => v.id === variantId) : undefined;
    const orderItem = createOrderItem(menuItem, variant);
    const orderItemId = orderItem.id;

    setTables(current => {
      const existingTableIndex = current.findIndex(t => t.tableNumber === tableNumber);
      
      if (existingTableIndex >= 0) {
        // Table exists, update its items
        const updatedTables = [...current];
        const table = updatedTables[existingTableIndex];
        const existingItemIndex = table.items.findIndex(item => item.id === orderItemId);
        
        if (existingItemIndex >= 0) {
          // Item exists, increase quantity
          table.items[existingItemIndex].quantity += 1;
        } else {
          // New item, add to table
          table.items.push(orderItem);
        }
        
        table.lastUpdated = new Date();
        return updatedTables;
      } else {
        // New table, create it
        return [...current, {
          tableNumber,
          items: [orderItem],
          lastUpdated: new Date(),
          status: 'draft'
        }];
      }
    });
  };

  const updateQuantity = (itemId: string, newQuantity: number, tableNumber: number) => {
    if (newQuantity <= 0) {
      removeItem(itemId, tableNumber);
      return;
    }

    setTables(current =>
      current.map(table =>
        table.tableNumber === tableNumber
          ? {
              ...table,
              items: table.items.map(item =>
                item.id === itemId
                  ? { ...item, quantity: newQuantity }
                  : item
              ),
              lastUpdated: new Date(),
              status: 'draft'
            }
          : table
      )
    );
  };

  const removeItem = (itemId: string, tableNumber: number) => {
    setTables(current =>
      current.map(table =>
        table.tableNumber === tableNumber
          ? {
              ...table,
              items: table.items.filter(item => item.id !== itemId),
              lastUpdated: new Date(),
              status: 'draft'
            }
          : table
      ).filter(table => table.items.length > 0) // Remove empty tables
    );
  };

  const clearTable = (tableNumber: number) => {
    setTables(current => current.filter(table => table.tableNumber !== tableNumber));
  };

  const confirmOrder = (tableNumber: number) => {
    const table = tables.find(t => t.tableNumber === tableNumber);
    if (!table || table.items.length === 0) return;

    const subtotal = table.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal * 1.1; // Include 10% VAT

    const confirmedOrder: Order = {
      id: `order-${Date.now()}`,
      tableNumber,
      items: [...table.items],
      total,
      status: 'confirmed',
      createdAt: new Date(),
      confirmedAt: new Date()
    };

    setConfirmedOrders(current => [...current, confirmedOrder]);
    
    // Update table status to confirmed
    setTables(current =>
      current.map(t =>
        t.tableNumber === tableNumber
          ? { ...t, status: 'confirmed', lastUpdated: new Date() }
          : t
      )
    );

    alert(`Đã xác nhận đơn hàng bàn ${tableNumber}!\nĐơn hàng đã được gửi xuống bếp.`);
  };

  const checkout = (tableNumber: number) => {
    const table = tables.find(t => t.tableNumber === tableNumber);
    if (!table || table.items.length === 0) return;

    const subtotal = table.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal * 1.1; // Include 10% VAT

    alert(`Đã thanh toán cho bàn ${tableNumber}!\nTổng: ${total.toLocaleString('vi-VN')}đ`);
    clearTable(tableNumber);
    
    // Switch back to tables tab after checkout
    setActiveTab('tables');
    setSelectedTable(null);
  };

  const moveTable = (fromTable: number, toTable: number) => {
    const sourceTable = tables.find(t => t.tableNumber === fromTable);
    if (!sourceTable || sourceTable.items.length === 0) return;

    setTables(current => {
      // Remove source table
      const withoutSource = current.filter(t => t.tableNumber !== fromTable);
      
      // Check if target table exists
      const targetExists = current.find(t => t.tableNumber === toTable);
      
      if (targetExists) {
        // Replace target table with source table data and clear the target
        return withoutSource.map(t => 
          t.tableNumber === toTable 
            ? { ...sourceTable, tableNumber: toTable, lastUpdated: new Date() }
            : t
        );
      } else {
        // Create new table with target number
        return [...withoutSource, { ...sourceTable, tableNumber: toTable, lastUpdated: new Date() }];
      }
    });

    // Update confirmed orders if any
    setConfirmedOrders(current => 
      current.map(order => 
        order.tableNumber === fromTable 
          ? { ...order, tableNumber: toTable }
          : order
      )
    );

    // Update selected table if it was the source
    if (selectedTable === fromTable) {
      setSelectedTable(toTable);
      setActiveTab('menu'); // Switch to menu tab to show the moved order
    }

    alert(`Đã chuyển đơn hàng từ bàn ${fromTable} sang bàn ${toTable}`);
  };

  const mergeTables = (fromTable: number, toTable: number) => {
    const sourceTable = tables.find(t => t.tableNumber === fromTable);
    if (!sourceTable || sourceTable.items.length === 0) return;

    setTables(current => {
      const targetTable = current.find(t => t.tableNumber === toTable);
      
      if (targetTable) {
        // Merge items from source to target
        const mergedItems = [...targetTable.items];
        
        sourceTable.items.forEach(sourceItem => {
          const existingIndex = mergedItems.findIndex(item => item.id === sourceItem.id);
          if (existingIndex >= 0) {
            // Item exists, add quantities
            mergedItems[existingIndex].quantity += sourceItem.quantity;
          } else {
            // New item, add to list
            mergedItems.push(sourceItem);
          }
        });

        return current
          .filter(t => t.tableNumber !== fromTable) // Remove source table
          .map(t => 
            t.tableNumber === toTable 
              ? { ...t, items: mergedItems, lastUpdated: new Date() }
              : t
          );
      } else {
        // Target table doesn't exist, just move the table
        return current.map(t => 
          t.tableNumber === fromTable 
            ? { ...t, tableNumber: toTable, lastUpdated: new Date() }
            : t
        );
      }
    });

    // Update confirmed orders - merge or move
    setConfirmedOrders(current => {
      const sourceOrders = current.filter(order => order.tableNumber === fromTable);
      const targetOrders = current.filter(order => order.tableNumber === toTable);
      const otherOrders = current.filter(order => order.tableNumber !== fromTable && order.tableNumber !== toTable);
      
      if (targetOrders.length > 0 && sourceOrders.length > 0) {
        // Merge confirmed orders - combine items and update total
        const mergedOrder = {
          ...targetOrders[0],
          items: [...targetOrders[0].items, ...sourceOrders.flatMap(o => o.items)],
          total: targetOrders.reduce((sum, o) => sum + o.total, 0) + sourceOrders.reduce((sum, o) => sum + o.total, 0)
        };
        return [...otherOrders, mergedOrder];
      } else if (sourceOrders.length > 0) {
        // Just move source orders to target table
        return [
          ...otherOrders,
          ...sourceOrders.map(order => ({ ...order, tableNumber: toTable }))
        ];
      }
      
      return current;
    });

    // Update selected table
    setSelectedTable(toTable);
    setActiveTab('menu');

    alert(`Đã ghép đơn hàng từ bàn ${fromTable} vào bàn ${toTable}`);
  };
  const selectTable = (tableNumber: number) => {
    setSelectedTable(tableNumber);
  };

  const switchToMenu = () => {
    if (selectedTable) {
      setActiveTab('menu');
    }
  };

  const switchToTables = () => {
    setActiveTab('tables');
  };

  return {
    tables,
    confirmedOrders,
    selectedTable,
    activeTab,
    getTableOrder,
    addToOrder,
    updateQuantity,
    removeItem,
    clearTable,
    confirmOrder,
    checkout,
    selectTable,
    switchToMenu,
    switchToTables,
    setActiveTab,
    moveTable,
    mergeTables
  };
};