import React, { useState } from 'react';
import { SalesReport } from '../../types';
import { Calendar, TrendingUp, DollarSign, ShoppingCart } from 'lucide-react';

interface ReportsManagementProps {
  // In a real app, this would come from backend
}

export const ReportsManagement: React.FC<ReportsManagementProps> = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Mock data - in real app this would come from backend
  const mockReport: SalesReport = {
    date: selectedDate,
    totalOrders: 45,
    totalRevenue: 12500000,
    topItems: [
      { itemName: 'Bia Hà Nội', quantity: 120, revenue: 3000000 },
      { itemName: 'Chả cá Lã Vọng', quantity: 15, revenue: 2700000 },
      { itemName: 'Lẩu hải sản - Lớn', quantity: 8, revenue: 2400000 },
      { itemName: 'Bún đậu mắm tôm', quantity: 25, revenue: 2125000 },
      { itemName: 'Nem nướng Nha Trang', quantity: 12, revenue: 1440000 },
    ],
    hourlyData: [
      { hour: 17, orders: 3, revenue: 850000 },
      { hour: 18, orders: 8, revenue: 2200000 },
      { hour: 19, orders: 12, revenue: 3400000 },
      { hour: 20, orders: 15, revenue: 4200000 },
      { hour: 21, orders: 7, revenue: 1850000 },
    ]
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Báo cáo bán hàng</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-500" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tổng đơn hàng</p>
              <p className="text-3xl font-bold text-gray-900">{mockReport.totalOrders}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            {formatDate(selectedDate)}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Doanh thu</p>
              <p className="text-2xl font-bold text-green-600">{formatPrice(mockReport.totalRevenue)}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Trung bình: {formatPrice(mockReport.totalRevenue / mockReport.totalOrders)}/đơn
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Giờ cao điểm</p>
              <p className="text-3xl font-bold text-red-600">20:00</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <TrendingUp className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            15 đơn hàng
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Selling Items */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Món bán chạy nhất</h3>
          <div className="space-y-4">
            {mockReport.topItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="bg-red-100 text-red-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{item.itemName}</p>
                    <p className="text-sm text-gray-500">Số lượng: {item.quantity}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">{formatPrice(item.revenue)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hourly Sales */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Doanh thu theo giờ</h3>
          <div className="space-y-3">
            {mockReport.hourlyData.map((data) => (
              <div key={data.hour} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-medium text-sm">
                    {data.hour}:00
                  </div>
                  <span className="text-gray-600">{data.orders} đơn</span>
                </div>
                <div className="font-semibold text-gray-800">
                  {formatPrice(data.revenue)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Reports */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Thống kê chi tiết</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">85%</p>
            <p className="text-sm text-gray-600">Tỷ lệ bàn có khách</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">45 phút</p>
            <p className="text-sm text-gray-600">Thời gian phục vụ TB</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-yellow-600">4.2</p>
            <p className="text-sm text-gray-600">Món/đơn hàng TB</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-red-600">98%</p>
            <p className="text-sm text-gray-600">Độ hài lòng KH</p>
          </div>
        </div>
      </div>
    </div>
  );
};