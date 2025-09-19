import React, { useState } from 'react';
import { TableOrder } from '../types';
import { ArrowRightLeft, Users, X } from 'lucide-react';

interface TableActionsProps {
  tables: TableOrder[];
  selectedTable: number;
  onMoveTable: (fromTable: number, toTable: number) => void;
  onMergeTables: (fromTable: number, toTable: number) => void;
  onClose: () => void;
}

export const TableActions: React.FC<TableActionsProps> = ({
  tables,
  selectedTable,
  onMoveTable,
  onMergeTables,
  onClose
}) => {
  const [targetTable, setTargetTable] = useState<number>(1);
  const [actionType, setActionType] = useState<'move' | 'merge'>('move');

  const currentTable = tables.find(t => t.tableNumber === selectedTable);
  const targetTableData = tables.find(t => t.tableNumber === targetTable);
  
  const availableTables = [...Array(20)].map((_, i) => i + 1).filter(num => num !== selectedTable);

  const handleAction = () => {
    if (actionType === 'move') {
      onMoveTable(selectedTable, targetTable);
    } else {
      onMergeTables(selectedTable, targetTable);
    }
    onClose();
  };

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
    return subtotal * 1.1;
  };

  const getTableItemCount = (tableNumber: number) => {
    const table = tables.find(t => t.tableNumber === tableNumber);
    return table ? table.items.reduce((sum, item) => sum + item.quantity, 0) : 0;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Quản lý bàn {selectedTable}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Table Info */}
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-800 mb-2">Bàn hiện tại: {selectedTable}</h4>
          <div className="text-sm text-blue-600">
            <p>{getTableItemCount(selectedTable)} món • {formatPrice(getTableTotal(selectedTable))}</p>
            {currentTable && (
              <div className="mt-2 space-y-1">
                {currentTable.items.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <span>{item.name}</span>
                    <span>x{item.quantity}</span>
                  </div>
                ))}
                {currentTable.items.length > 3 && (
                  <p className="text-blue-500">+{currentTable.items.length - 3} món khác</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action Type Selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Chọn hành động:
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                value="move"
                checked={actionType === 'move'}
                onChange={(e) => setActionType(e.target.value as 'move')}
                className="mr-2"
              />
              <ArrowRightLeft className="w-4 h-4 mr-2 text-blue-600" />
              <span>Đổi bàn (chuyển toàn bộ đơn hàng)</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="merge"
                checked={actionType === 'merge'}
                onChange={(e) => setActionType(e.target.value as 'merge')}
                className="mr-2"
              />
              <Users className="w-4 h-4 mr-2 text-green-600" />
              <span>Ghép bàn (gộp đơn hàng vào bàn khác)</span>
            </label>
          </div>
        </div>

        {/* Target Table Selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {actionType === 'move' ? 'Chuyển đến bàn:' : 'Ghép vào bàn:'}
          </label>
          <select
            value={targetTable}
            onChange={(e) => setTargetTable(parseInt(e.target.value))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
          >
            {availableTables.map(tableNum => (
              <option key={tableNum} value={tableNum}>
                Bàn {tableNum} 
                {getTableItemCount(tableNum) > 0 
                  ? ` (${getTableItemCount(tableNum)} món - ${formatPrice(getTableTotal(tableNum))})`
                  : ' (Trống)'
                }
              </option>
            ))}
          </select>
        </div>

        {/* Target Table Info */}
        {targetTableData && (
          <div className="mb-4 p-4 bg-yellow-50 rounded-lg">
            <h4 className="font-medium text-yellow-800 mb-2">Bàn đích: {targetTable}</h4>
            <div className="text-sm text-yellow-600">
              <p>{getTableItemCount(targetTable)} món • {formatPrice(getTableTotal(targetTable))}</p>
              {targetTableData.items.length > 0 && (
                <div className="mt-2 space-y-1">
                  {targetTableData.items.slice(0, 2).map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <span>{item.name}</span>
                      <span>x{item.quantity}</span>
                    </div>
                  ))}
                  {targetTableData.items.length > 2 && (
                    <p className="text-yellow-500">+{targetTableData.items.length - 2} món khác</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Warning for merge */}
        {actionType === 'merge' && targetTableData && targetTableData.items.length > 0 && (
          <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
            <p className="text-sm text-orange-700">
              ⚠️ Đơn hàng từ bàn {selectedTable} sẽ được gộp vào bàn {targetTable}. 
              Bàn {selectedTable} sẽ trở thành trống.
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={handleAction}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors text-white ${
              actionType === 'move' 
                ? 'bg-blue-600 hover:bg-blue-700' 
                : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {actionType === 'move' ? 'Đổi bàn' : 'Ghép bàn'}
          </button>
        </div>
      </div>
    </div>
  );
};