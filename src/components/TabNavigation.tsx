import React from 'react';
import { TabType } from '../types';
import { Grid3X3, Menu, ArrowLeft } from 'lucide-react';

interface TabNavigationProps {
  activeTab: TabType;
  selectedTable: number | null;
  onTabChange: (tab: TabType) => void;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  selectedTable,
  onTabChange
}) => {
  return (
    <div className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex space-x-1">
            <button
              onClick={() => onTabChange('tables')}
              className={`
                flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2
                ${activeTab === 'tables' 
                  ? 'text-red-600 border-red-600 bg-red-50' 
                  : 'text-gray-600 border-transparent hover:text-red-600 hover:bg-red-50'
                }
              `}
            >
              <Grid3X3 className="w-4 h-4" />
              Chọn Bàn
            </button>

            <button
              onClick={() => onTabChange('menu')}
              disabled={!selectedTable}
              className={`
                flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2
                ${activeTab === 'menu' && selectedTable
                  ? 'text-red-600 border-red-600 bg-red-50' 
                  : selectedTable
                  ? 'text-gray-600 border-transparent hover:text-red-600 hover:bg-red-50'
                  : 'text-gray-400 border-transparent cursor-not-allowed'
                }
              `}
            >
              <Menu className="w-4 h-4" />
              Menu & Gọi Món
              {selectedTable && (
                <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs font-bold">
                  Bàn {selectedTable}
                </span>
              )}
            </button>
          </div>

          {activeTab === 'menu' && selectedTable && (
            <button
              onClick={() => onTabChange('tables')}
              className="flex items-center gap-2 text-gray-600 hover:text-red-600 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Về chọn bàn
            </button>
          )}
        </div>
      </div>
    </div>
  );
};