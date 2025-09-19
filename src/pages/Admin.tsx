import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminTabType } from '../types';
import { AdminLayout } from '../components/admin/AdminLayout';
import { Dashboard } from '../components/admin/Dashboard';
import { ProductManagement } from '../components/admin/ProductManagement';
import { KitchenManagement } from '../components/admin/KitchenManagement';
import { ReportsManagement } from '../components/admin/ReportsManagement';
import { StaffManagement } from '../components/admin/StaffManagement';
import { TableManagement } from '../components/admin/TableManagement';
import { SettingsManagement } from '../components/admin/SettingsManagement';
import { useTableOrders } from '../hooks/useTableOrders';
import { useOrders } from '../hooks/useSupabaseData';
import { ArrowLeft } from 'lucide-react';

export const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTabType>('dashboard');
  const { orders: confirmedOrders, updateOrderStatus } = useOrders();

  const handleUpdateOrderStatus = async (orderId: string, status: any) => {
    try {
      await updateOrderStatus(orderId, status);
    } catch (err) {
      alert('Lỗi cập nhật trạng thái: ' + (err instanceof Error ? err.message : 'Unknown error'));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Về POS
              </Link>
              <div className="h-6 w-px bg-gray-300" />
              <h1 className="text-2xl font-bold text-gray-800">Quản lý hệ thống</h1>
            </div>
            <div className="text-sm text-gray-500">
              Quán Nhậu Sài Gòn - Admin Panel
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="p-4">
            <div className="space-y-2">
              {[
                { id: 'dashboard' as AdminTabType, name: 'Tổng quan', icon: '📊' },
                { id: 'tables' as AdminTabType, name: 'Quản lý bàn', icon: '🪑' },
                { id: 'products' as AdminTabType, name: 'Quản lý sản phẩm', icon: '📦' },
                { id: 'kitchen' as AdminTabType, name: 'Quản lý bếp', icon: '👨‍🍳' },
                { id: 'reports' as AdminTabType, name: 'Báo cáo', icon: '📊' },
                { id: 'staff' as AdminTabType, name: 'Nhân viên', icon: '👥' },
                { id: 'settings' as AdminTabType, name: 'Cài đặt', icon: '⚙️' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors
                    ${activeTab === tab.id
                      ? 'bg-red-100 text-red-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                    }
                  `}
                >
                  <span className="text-lg">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'tables' && <TableManagement />}
          {activeTab === 'products' && (
            <ProductManagement />
          )}
          {activeTab === 'kitchen' && (
            <KitchenManagement
              confirmedOrders={confirmedOrders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
            />
          )}
          {activeTab === 'reports' && <ReportsManagement />}
          {activeTab === 'staff' && <StaffManagement />}
          {activeTab === 'settings' && <SettingsManagement />}
        </main>
      </div>
    </div>
  );
};