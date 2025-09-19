import React from 'react';
import { OrderItem } from '../types';
import { Minus, Plus, Trash2, Receipt } from 'lucide-react';

interface OrderSummaryProps {
  orderItems: OrderItem[];
  tableNumber: number;
  tableStatus: 'draft' | 'confirmed' | 'cooking' | 'ready' | 'completed';
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onConfirmOrder: () => void;
  onCheckout: () => void;
  onClearOrder: () => void;
  onBackToTables: () => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  orderItems,
  tableNumber,
  tableStatus,
  onUpdateQuantity,
  onRemoveItem,
  onConfirmOrder,
  onCheckout,
  onClearOrder,
  onBackToTables
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% VAT
  const total = subtotal + tax;
  
  // Create a key to force re-render when order items change
  const orderKey = `${tableNumber}-${orderItems.length}-${orderItems.map(item => `${item.id}-${item.quantity}`).join('-')}`;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'cooking': return 'bg-yellow-100 text-yellow-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'draft': return 'Đang soạn';
      case 'confirmed': return 'Đã xác nhận';
      case 'cooking': return 'Đang nấu';
      case 'ready': return 'Sẵn sàng';
      case 'completed': return 'Hoàn thành';
      default: return 'Không xác định';
    }
  };
  return (
    <div key={orderKey} className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Bàn số {tableNumber}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(tableStatus)}`}>
              {getStatusText(tableStatus)}
            </span>
          </div>
          <button
            onClick={onBackToTables}
            className="text-sm text-blue-600 hover:text-blue-800 underline"
          >
            ← Về chọn bàn
          </button>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onClearOrder}
            className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50"
            title="Xóa tất cả"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {orderItems.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Chưa có món nào được chọn</p>
      ) : (
        <>
          <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
            {orderItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">{item.name}</h4>
                  <p className="text-red-600 font-semibold">{formatPrice(item.price)}</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 bg-red-100 hover:bg-red-200 rounded-full flex items-center justify-center text-red-600"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="w-8 h-8 bg-red-50 hover:bg-red-100 rounded-full flex items-center justify-center text-red-500 ml-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Tạm tính:</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>VAT (10%):</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-800 border-t border-gray-200 pt-2">
              <span>Tổng cộng:</span>
              <span className="text-red-600">{formatPrice(total)}</span>
            </div>
          </div>

          <div className="space-y-2 mt-4">
            {tableStatus === 'draft' && (
              <button
                onClick={onConfirmOrder}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <Receipt className="w-5 h-5" />
                Xác nhận đơn hàng
              </button>
            )}
            
            {(tableStatus === 'confirmed' || tableStatus === 'cooking' || tableStatus === 'ready') && (
              <button
                onClick={onCheckout}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <Receipt className="w-5 h-5" />
                Thanh toán
              </button>
            )}
            
            {tableStatus === 'draft' && (
              <button
                onClick={onCheckout}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <Receipt className="w-4 h-4" />
                Thanh toán ngay
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};