import React, { useState } from 'react';
import { Table } from '../../types';
import { Plus, Edit, Trash2, Save, X, Users, MapPin, Eye, EyeOff } from 'lucide-react';

interface TableFormDialogProps {
  isOpen: boolean;
  isEditing: boolean;
  formData: Partial<Table>;
  onFormDataChange: (data: Partial<Table>) => void;
  onSave: () => void;
  onCancel: () => void;
}

const TableFormDialog: React.FC<TableFormDialogProps> = ({
  isOpen,
  isEditing,
  formData,
  onFormDataChange,
  onSave,
  onCancel
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">
            {isEditing ? 'Chỉnh sửa thông tin bàn' : 'Thêm bàn mới'}
          </h3>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Số bàn</label>
            <input
              type="number"
              value={formData.number || ''}
              onChange={(e) => onFormDataChange({ ...formData, number: parseInt(e.target.value) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              min="1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sức chứa (người)</label>
            <input
              type="number"
              value={formData.capacity || ''}
              onChange={(e) => onFormDataChange({ ...formData, capacity: parseInt(e.target.value) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              min="1"
              max="20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vị trí</label>
            <select
              value={formData.location || ''}
              onChange={(e) => onFormDataChange({ ...formData, location: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Chọn vị trí</option>
              <option value="Tầng 1 - Khu A">Tầng 1 - Khu A</option>
              <option value="Tầng 1 - Khu B">Tầng 1 - Khu B</option>
              <option value="Tầng 2 - Khu A">Tầng 2 - Khu A</option>
              <option value="Tầng 2 - Khu B">Tầng 2 - Khu B</option>
              <option value="Sân thượng">Sân thượng</option>
            </select>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive || false}
              onChange={(e) => onFormDataChange({ ...formData, isActive: e.target.checked })}
              className="mr-2"
            />
            <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
              Bàn đang hoạt động
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ghi chú</label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => onFormDataChange({ ...formData, description: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows={2}
              placeholder="Mô tả đặc điểm bàn..."
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={onSave}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
};

export const TableManagement: React.FC = () => {
  const [tables, setTables] = useState<Table[]>([
    {
      id: '1',
      number: 1,
      capacity: 4,
      location: 'Tầng 1 - Khu A',
      isActive: true,
      description: 'Bàn gần cửa sổ',
      createdAt: new Date('2024-01-01')
    },
    {
      id: '2',
      number: 2,
      capacity: 6,
      location: 'Tầng 1 - Khu A',
      isActive: true,
      description: 'Bàn tròn lớn',
      createdAt: new Date('2024-01-01')
    },
    {
      id: '3',
      number: 3,
      capacity: 2,
      location: 'Tầng 1 - Khu B',
      isActive: true,
      description: 'Bàn đôi',
      createdAt: new Date('2024-01-01')
    },
    {
      id: '4',
      number: 4,
      capacity: 8,
      location: 'Tầng 1 - Khu B',
      isActive: true,
      description: 'Bàn VIP',
      createdAt: new Date('2024-01-01')
    },
    {
      id: '5',
      number: 5,
      capacity: 4,
      location: 'Tầng 2 - Khu A',
      isActive: false,
      description: 'Bàn đang sửa chữa',
      createdAt: new Date('2024-01-01')
    }
  ]);

  const [editingTable, setEditingTable] = useState<Table | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formData, setFormData] = useState<Partial<Table>>({});
  const [totalTablesConfig, setTotalTablesConfig] = useState(20);
  const [showDialog, setShowDialog] = useState(false);

  const handleEdit = (table: Table) => {
    setEditingTable(table);
    setFormData(table);
    setIsAddingNew(false);
    setShowDialog(true);
  };

  const handleAddNew = () => {
    setIsAddingNew(true);
    setEditingTable(null);
    const nextNumber = Math.max(...tables.map(t => t.number), 0) + 1;
    setFormData({
      id: Date.now().toString(),
      number: nextNumber,
      capacity: 4,
      location: 'Tầng 1 - Khu A',
      isActive: true,
      description: '',
      createdAt: new Date()
    });
    setShowDialog(true);
  };

  const handleSave = () => {
    if (!formData.number || !formData.capacity || !formData.location) return;

    const updatedTable: Table = {
      id: formData.id || Date.now().toString(),
      number: formData.number,
      capacity: formData.capacity,
      location: formData.location,
      isActive: formData.isActive !== undefined ? formData.isActive : true,
      description: formData.description || '',
      createdAt: formData.createdAt || new Date()
    };

    if (isAddingNew) {
      setTables([...tables, updatedTable]);
    } else {
      setTables(tables.map(t => t.id === updatedTable.id ? updatedTable : t));
    }

    setEditingTable(null);
    setIsAddingNew(false);
    setFormData({});
    setShowDialog(false);
  };

  const handleDelete = (tableId: string) => {
    if (confirm('Bạn có chắc muốn xóa bàn này?')) {
      setTables(tables.filter(t => t.id !== tableId));
    }
  };

  const handleCancel = () => {
    setEditingTable(null);
    setIsAddingNew(false);
    setFormData({});
    setShowDialog(false);
  };

  const toggleActive = (tableId: string) => {
    setTables(tables.map(t => 
      t.id === tableId ? { ...t, isActive: !t.isActive } : t
    ));
  };

  const handleBulkCreate = () => {
    if (confirm(`Bạn có chắc muốn tạo ${totalTablesConfig} bàn tự động?`)) {
      const newTables: Table[] = [];
      for (let i = 1; i <= totalTablesConfig; i++) {
        if (!tables.find(t => t.number === i)) {
          newTables.push({
            id: `auto-${i}-${Date.now()}`,
            number: i,
            capacity: 4,
            location: i <= 10 ? 'Tầng 1 - Khu A' : 'Tầng 1 - Khu B',
            isActive: true,
            description: `Bàn số ${i}`,
            createdAt: new Date()
          });
        }
      }
      setTables([...tables, ...newTables]);
      alert(`Đã tạo ${newTables.length} bàn mới!`);
    }
  };

  const getLocationColor = (location: string) => {
    if (location.includes('Tầng 1')) {
      return location.includes('Khu A') ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800';
    }
    return 'bg-purple-100 text-purple-800';
  };

  const activeTables = tables.filter(t => t.isActive);
  const inactiveTables = tables.filter(t => !t.isActive);
  const totalCapacity = activeTables.reduce((sum, t) => sum + t.capacity, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Quản lý bàn</h2>
        <div className="flex gap-3">
          <button
            onClick={handleAddNew}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Thêm bàn
          </button>
          <button
            onClick={handleBulkCreate}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
          >
            Tạo bàn tự động
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-blue-600">{tables.length}</div>
          <div className="text-sm text-gray-600">Tổng số bàn</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-green-600">{activeTables.length}</div>
          <div className="text-sm text-gray-600">Bàn hoạt động</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-red-600">{inactiveTables.length}</div>
          <div className="text-sm text-gray-600">Bàn tạm ngưng</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-purple-600">{totalCapacity}</div>
          <div className="text-sm text-gray-600">Tổng chỗ ngồi</div>
        </div>
      </div>

      {/* Bulk Create Configuration */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Cấu hình tự động</h3>
        <div className="flex items-center gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tổng số bàn muốn có:
            </label>
            <input
              type="number"
              value={totalTablesConfig}
              onChange={(e) => setTotalTablesConfig(parseInt(e.target.value) || 20)}
              className="w-32 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              min="1"
              max="100"
            />
          </div>
          <div className="text-sm text-gray-600">
            <p>Hệ thống sẽ tạo các bàn còn thiếu từ 1 đến {totalTablesConfig}</p>
            <p>Các bàn đã tồn tại sẽ không bị thay đổi</p>
          </div>
        </div>
      </div>

      {/* Table Form Dialog */}
      <TableFormDialog
        isOpen={showDialog}
        isEditing={!isAddingNew}
        formData={formData}
        onFormDataChange={setFormData}
        onSave={handleSave}
        onCancel={handleCancel}
      />

      {/* Tables List */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bàn
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sức chứa
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vị trí
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ghi chú
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tables.sort((a, b) => a.number - b.number).map((table) => (
                <tr key={table.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="font-bold text-lg text-gray-900">Bàn {table.number}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span className="font-medium">{table.capacity} người</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full ${getLocationColor(table.location)}`}>
                      <MapPin className="w-3 h-3" />
                      {table.location}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggleActive(table.id)}
                      className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full ${
                        table.isActive 
                          ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                          : 'bg-red-100 text-red-800 hover:bg-red-200'
                      }`}
                    >
                      {table.isActive ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {table.isActive ? 'Hoạt động' : 'Tạm ngưng'}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{table.description || '—'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(table)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Chỉnh sửa"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(table.id)}
                        className="text-red-600 hover:text-red-800"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};