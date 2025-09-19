import React from 'react';
import { TableOrder } from '../types';
import { Users, Clock, DollarSign, MoreVertical } from 'lucide-react';

interface TableGridProps {
  tables: TableOrder[];
  selectedTable: number | null;
  onSelectTable: (tableNumber: number) => void;
  onSwitchToMenu: () => void;
  onTableAction: (tableNumber: number) => void;
}

export const TableGrid: React.FC<TableGridProps> = ({
  tables,
  selectedTable,
  onSelectTable,
  onSwitchToMenu,
  onTableAction
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const getTableTotal = (tableNumber: number) => {
    const table = tables.find(t => t.tableNumber === tableNumber);
    if (!table || table.items.length === 0) return 0;
    
    const subtotal = table.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return subtotal * 1.1; // Include 10% VAT
  };

  const getTableItemCount = (tableNumber: number) => {
    const table = tables.find(t => t.tableNumber === tableNumber);
    return table ? table.items.reduce((sum, item) => sum + item.quantity, 0) : 0;
  };

  const getTableStatus = (tableNumber: number) => {
    const table = tables.find(t => t.tableNumber === tableNumber);
    const itemCount = getTableItemCount(tableNumber);
    
    if (itemCount === 0) return { status: 'empty', color: 'bg-gray-100 border-gray-300', statusText: 'Trống' };
    
    const tableStatus = table?.status || 'draft';
    switch (tableStatus) {
      case 'draft':
        return { status: 'draft', color: 'bg-yellow-50 border-yellow-300', statusText: 'Đang soạn' };
      case 'confirmed':
        return { status: 'confirmed', color: 'bg-blue-50 border-blue-300', statusText: 'Đã xác nhận' };
      case 'cooking':
        return { status: 'cooking', color: 'bg-orange-50 border-orange-300', statusText: 'Đang nấu' };
      case 'ready':
        return { status: 'ready', color: 'bg-green-50 border-green-300', statusText: 'Sẵn sàng' };
      case 'completed':
        return { status: 'completed', color: 'bg-red-50 border-red-300', statusText: 'Hoàn thành' };
      default:
        return { status: 'draft', color: 'bg-yellow-50 border-yellow-300', statusText: 'Đang soạn' };
    }
  };

  // Force re-render when tables data changes
  const tableKey = `${tables.length}-${tables.map(t => `${t.tableNumber}-${t.items.length}-${t.lastUpdated.getTime()}`).join('-')}`;

  return (
    <div key={tableKey} className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Chọn Bàn</h2>
        {selectedTable && (
          <button
            onClick={onSwitchToMenu}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Đi tới Menu →
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {[...Array(20)].map((_, i) => {
          const tableNumber = i + 1;
          const { color, statusText } = getTableStatus(tableNumber);
          const itemCount = getTableItemCount(tableNumber);
          const total = getTableTotal(tableNumber);
          const isSelected = selectedTable === tableNumber;

          return (
            <div
              key={tableNumber}
              onClick={() => onSelectTable(tableNumber)}
              className={`
                relative p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md
                ${isSelected ? 'border-red-500 bg-red-100' : color}
                ${isSelected ? 'ring-2 ring-red-300' : ''}
              `}
            >
              {/* Table Actions Button */}
              {itemCount > 0 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTableAction(tableNumber);
                  }}
                  className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
                  title="Quản lý bàn"
                >
                  <MoreVertical className="w-3 h-3 text-gray-600" />
                </button>
              )}

              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="w-6 h-6 text-gray-600" />
                </div>
                <div className="font-bold text-lg text-gray-800 mb-1">
                  Bàn {tableNumber}
                </div>
                
                {itemCount > 0 && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-center text-sm text-gray-600">
                      <Clock className="w-3 h-3 mr-1" />
                      {itemCount} món
                    </div>
                    <div className="flex items-center justify-center text-sm font-semibold text-red-600">
                      <DollarSign className="w-3 h-3 mr-1" />
                      {formatPrice(total)}
                    </div>
                  </div>
                )}
                
                {itemCount === 0 && (
                  <div className="text-sm text-gray-500">{statusText}</div>
                )}
                
                {itemCount > 0 && (
                  <div className="text-xs text-gray-600 mt-1">{statusText}</div>
                )}
              </div>

              {itemCount > 0 && (
                <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  {itemCount}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {selectedTable && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-blue-800">
                Đã chọn: Bàn {selectedTable}
              </h3>
              <p className="text-blue-600 text-sm">
                {getTableItemCount(selectedTable)} món • {formatPrice(getTableTotal(selectedTable))}
              </p>
            </div>
            <button
              onClick={onSwitchToMenu}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Bắt đầu gọi món
            </button>
          </div>
        </div>
      )}
    </div>
  );
};