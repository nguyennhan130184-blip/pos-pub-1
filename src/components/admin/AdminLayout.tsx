import React from 'react';
import { AdminTabType } from '../../types';
import { Package, BarChart3, Users, Settings, ArrowLeft } from 'lucide-react';

interface AdminLayoutProps {
  activeTab: AdminTabType;
  onTabChange: (tab: AdminTabType) => void;
  onBackToPOS: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activeTab,
  onTabChange,
  onBackToPOS,
  children
}) => {
  const tabs = [
    { id: 'products' as AdminTabType, name: 'Quản lý sản phẩm', icon: Package },
    { id: 'reports' as AdminTabType, name: 'Báo cáo', icon: BarChart3 },
    { id: 'staff' as AdminTabType, name: 'Nhân viên', icon: Users },
    { id: 'settings' as AdminTabType, name: 'Cài đặt', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBackToPOS}
                className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Về POS
              </button>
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
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors
                      ${activeTab === tab.id
                        ? 'bg-red-100 text-red-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.name}
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};