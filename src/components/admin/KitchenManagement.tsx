import React, { useState } from 'react';
import { Order } from '../../types';
import { Clock, CheckCircle, AlertCircle, Users } from 'lucide-react';

interface KitchenManagementProps {
  confirmedOrders: Order[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export const KitchenManagement: React.FC<KitchenManagementProps> = ({
  confirmedOrders,
  onUpdateOrderStatus
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'cooking': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'ready': return 'bg-green-100 text-green-800 border-green-300';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'confirmed': return 'Chờ nấu';
      case 'cooking': return 'Đang nấu';
      case 'ready': return 'Sẵn sàng';
      case 'completed': return 'Hoàn thành';
      default: return 'Không xác định';
    }
  };

  const getNextStatus = (currentStatus: Order['status']): Order['status'] | null => {
    switch (currentStatus) {
      case 'confirmed': return 'cooking';
      case 'cooking': return 'ready';
      case 'ready': return 'completed';
      default: return null;
    }
  };

  const getNextStatusText = (currentStatus: Order['status']): string => {
    switch (currentStatus) {
      case 'confirmed': return 'Bắt đầu nấu';
      case 'cooking': return 'Hoàn thành món';
      case 'ready': return 'Đã phục vụ';
      default: return '';
    }
  };

  const activeOrders = confirmedOrders.filter(order => order.status !== 'completed');
  const completedOrders = confirmedOrders.filter(order => order.status === 'completed');

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Quản lý bếp</h2>
        <div className="flex items-center gap-4">
          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            {activeOrders.length} đơn đang xử lý
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-blue-600">
            {confirmedOrders.filter(o => o.status === 'confirmed').length}
          </div>
          <div className="text-sm text-gray-600">Chờ nấu</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-yellow-600">
            {confirmedOrders.filter(o => o.status === 'cooking').length}
          </div>
          <div className="text-sm text-gray-600">Đang nấu</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-green-600">
            {confirmedOrders.filter(o => o.status === 'ready').length}
          </div>
          <div className="text-sm text-gray-600">Sẵn sàng</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-gray-600">
            {confirmedOrders.filter(o => o.status === 'completed').length}
          </div>
          <div className="text-sm text-gray-600">Hoàn thành</div>
        </div>
      </div>

      {/* Active Orders */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Đơn hàng đang xử lý</h3>
        {activeOrders.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="text-gray-400 text-4xl mb-4">🍽️</div>
            <p className="text-gray-500">Không có đơn hàng nào đang xử lý</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg shadow-lg p-4 border-l-4 border-blue-500">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-gray-500" />
                    <span className="font-bold text-lg">Bàn {order.tableNumber}</span>
                  </div>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <Clock className="w-4 h-4" />
                  <span>Xác nhận: {formatTime(order.confirmedAt || order.createdAt)}</span>
                </div>

                <div className="space-y-2 mb-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-gray-600">x{item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold">Tổng:</span>
                  <span className="font-bold text-red-600">{formatPrice(order.total)}</span>
                </div>

                {getNextStatus(order.status) && (
                  <button
                    onClick={() => onUpdateOrderStatus(order.id, getNextStatus(order.status)!)}
                    className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                      order.status === 'confirmed' 
                        ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                        : order.status === 'cooking'
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : 'bg-gray-600 hover:bg-gray-700 text-white'
                    }`}
                  >
                    {getNextStatusText(order.status)}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completed Orders */}
      {completedOrders.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Đơn hàng đã hoàn thành</h3>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Bàn
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Thời gian
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Món ăn
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tổng tiền
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {completedOrders.slice(0, 10).map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-medium">Bàn {order.tableNumber}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {formatTime(order.confirmedAt || order.createdAt)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          {order.items.slice(0, 2).map((item, index) => (
                            <div key={index}>{item.name} x{item.quantity}</div>
                          ))}
                          {order.items.length > 2 && (
                            <div className="text-gray-500">+{order.items.length - 2} món khác</div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-semibold text-red-600">{formatPrice(order.total)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};