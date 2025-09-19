import React from 'react';
import { Beer, Clock, Users } from 'lucide-react';

interface HeaderProps {
  selectedTable: number | null;
  totalTables: number;
}

export const Header: React.FC<HeaderProps> = ({ selectedTable, totalTables }) => {
  const currentTime = new Date().toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <header className="bg-gradient-to-r from-red-600 to-red-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Beer className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">Quán Nhậu Sài Gòn</h1>
              <p className="text-red-200 text-sm">Hệ thống bán hàng POS</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span className="font-medium">{currentTime}</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span className="font-medium">
                  {totalTables > 0 ? `${totalTables} bàn có khách` : 'Chưa có bàn nào'}
                </span>
              </div>
              
              {selectedTable && (
                <div className="bg-red-500 text-white px-3 py-1 rounded-full font-bold">
                  Bàn {selectedTable}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};