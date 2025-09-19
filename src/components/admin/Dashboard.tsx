import React from 'react';
import { useTableOrders } from '../../hooks/useTableOrders';
import { 
  Users, 
  DollarSign, 
  ShoppingCart, 
  TrendingUp, 
  Clock, 
  AlertCircle,
  CheckCircle,
  Coffee,
  UtensilsCrossed
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { tables, confirmedOrders } = useTableOrders();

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

  // Tính toán thống kê
  const activeTables = tables.filter(t => t.items.length > 0);
  const totalRevenue = tables.reduce((sum, table) => {
    const tableTotal = table.items.reduce((tableSum, item) => tableSum + (item.price * item.quantity), 0);
    return sum + (tableTotal * 1.1); // Include VAT
  }, 0);
  
  const totalOrders = confirmedOrders.length;
  const pendingOrders = confirmedOrders.filter(o => o.status === 'confirmed').length;
  const cookingOrders = confirmedOrders.filter(o => o.status === 'cooking').length;
  const readyOrders = confirmedOrders.filter(o => o.status === 'ready').length;

  // Top món ăn được gọi nhiều nhất
  const itemStats = new Map<string, { name: string; quantity: number; revenue: number }>();
  
  tables.forEach(table => {
    table.items.forEach(item => {
      const existing = itemStats.get(item.name);
      if (existing) {
        existing.quantity += item.quantity;
        existing.revenue += item.price * item.quantity;
      } else {
        itemStats.set(item.name, {
          name: item.name,
          quantity: item.quantity,
          revenue: item.price * item.quantity
        });
      }
    });
  });

  const topItems = Array.from(itemStats.values())
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  // Thống kê theo giờ (mock data cho demo)
  const currentHour = new Date().getHours();
  const hourlyStats = [
    { hour: currentHour - 2, orders: 3, revenue: 850000 },
    { hour: currentHour - 1, orders: 8, revenue: 2200000 },
    { hour: currentHour, orders: activeTables.length, revenue: totalRevenue },
  ].filter(stat => stat.hour >= 0);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Tổng quan hệ thống</h2>
        <p className="text-gray-600">Cập nhật lúc {formatTime(new Date())}</p>
      </div>

      {/* Thống kê tổng quan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Bàn đang phục vụ</p>
              <p className="text-3xl font-bold text-blue-600">{activeTables.length}</p>
              <p className="text-sm text-gray-500">/ 20 bàn</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Doanh thu hôm nay</p>
              <p className="text-2xl font-bold text-green-600">{formatPrice(totalRevenue)}</p>
              <p className="text-sm text-green-500">+12% so với hôm qua</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Đơn hàng</p>
              <p className="text-3xl font-bold text-purple-600">{totalOrders}</p>
              <p className="text-sm text-gray-500">Đã xác nhận</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <ShoppingCart className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tỷ lệ lấp đầy</p>
              <p className="text-3xl font-bold text-red-600">{Math.round((activeTables.length / 20) * 100)}%</p>
              <p className="text-sm text-gray-500">Hiệu suất cao</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <TrendingUp className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Trạng thái đơn hàng */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Trạng thái bếp</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-yellow-600" />
                <span className="font-medium text-yellow-800">Chờ nấu</span>
              </div>
              <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full font-bold">
                {pendingOrders}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-3">
                <UtensilsCrossed className="w-5 h-5 text-orange-600" />
                <span className="font-medium text-orange-800">Đang nấu</span>
              </div>
              <span className="bg-orange-200 text-orange-800 px-3 py-1 rounded-full font-bold">
                {cookingOrders}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-800">Sẵn sàng</span>
              </div>
              <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full font-bold">
                {readyOrders}
              </span>
            </div>
          </div>
        </div>

        {/* Doanh thu theo giờ */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Doanh thu theo giờ</h3>
          <div className="space-y-3">
            {hourlyStats.map((stat) => (
              <div key={stat.hour} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-medium text-sm">
                    {stat.hour}:00
                  </div>
                  <span className="text-gray-600">{stat.orders} đơn</span>
                </div>
                <div className="font-semibold text-gray-800">
                  {formatPrice(stat.revenue)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Món bán chạy */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Món bán chạy nhất</h3>
          {topItems.length === 0 ? (
            <div className="text-center py-8">
              <Coffee className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">Chưa có dữ liệu</p>
            </div>
          ) : (
            <div className="space-y-3">
              {topItems.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="bg-red-100 text-red-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-500">Số lượng: {item.quantity}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">{formatPrice(item.revenue)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cảnh báo và thông báo */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Thông báo hệ thống</h3>
          <div className="space-y-3">
            {readyOrders > 0 && (
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium text-green-800">Món ăn sẵn sàng</p>
                  <p className="text-sm text-green-600">
                    Có {readyOrders} món đã hoàn thành, cần phục vụ ngay
                  </p>
                </div>
              </div>
            )}

            {activeTables.length >= 18 && (
              <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="font-medium text-yellow-800">Quán gần đầy</p>
                  <p className="text-sm text-yellow-600">
                    {activeTables.length}/20 bàn đang có khách
                  </p>
                </div>
              </div>
            )}

            {cookingOrders > 5 && (
              <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                <Clock className="w-5 h-5 text-orange-600 mt-0.5" />
                <div>
                  <p className="font-medium text-orange-800">Bếp đang bận</p>
                  <p className="text-sm text-orange-600">
                    Có {cookingOrders} đơn đang nấu, cần theo dõi thời gian
                  </p>
                </div>
              </div>
            )}

            {activeTables.length === 0 && totalOrders === 0 && (
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <Coffee className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-800">Sẵn sàng phục vụ</p>
                  <p className="text-sm text-blue-600">
                    Hệ thống đang hoạt động bình thường
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};