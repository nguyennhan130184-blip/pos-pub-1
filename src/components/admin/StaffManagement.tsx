import React, { useState } from 'react';
import { Staff } from '../../types';
import { Plus, Edit, Trash2, Save, X, Phone, Mail, Calendar } from 'lucide-react';
import { useStaff } from '../../hooks/useSupabaseData';

interface StaffFormDialogProps {
  isOpen: boolean;
  isEditing: boolean;
  formData: Partial<Staff>;
  onFormDataChange: (data: Partial<Staff>) => void;
  onSave: () => void;
  onCancel: () => void;
}

const StaffFormDialog: React.FC<StaffFormDialogProps> = ({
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
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">
            {isEditing ? 'Chỉnh sửa thông tin nhân viên' : 'Thêm nhân viên mới'}
          </h3>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên</label>
            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) => onFormDataChange({ ...formData, name: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Chức vụ</label>
            <select
              value={formData.role || 'waiter'}
              onChange={(e) => onFormDataChange({ ...formData, role: e.target.value as Staff['role'] })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
            >
              <option value="waiter">Phục vụ</option>
              <option value="cashier">Thu ngân</option>
              <option value="admin">Quản lý</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
            <input
              type="tel"
              value={formData.phone || ''}
              onChange={(e) => onFormDataChange({ ...formData, phone: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={formData.email || ''}
              onChange={(e) => onFormDataChange({ ...formData, email: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Lương (VND)</label>
            <input
              type="number"
              value={formData.salary || 0}
              onChange={(e) => onFormDataChange({ ...formData, salary: parseInt(e.target.value) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ngày bắt đầu</label>
            <input
              type="date"
              value={formData.startDate ? formData.startDate.toISOString().split('T')[0] : ''}
              onChange={(e) => onFormDataChange({ ...formData, startDate: new Date(e.target.value) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>

          <div className="flex items-center md:col-span-2">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive || false}
              onChange={(e) => onFormDataChange({ ...formData, isActive: e.target.checked })}
              className="mr-2"
            />
            <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
              Đang làm việc
            </label>
          </div>
        </div>

        <div className="flex gap-3">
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

interface StaffManagementProps {
  // Props are now handled by the hook
}

export const StaffManagement: React.FC<StaffManagementProps> = () => {
  const { staff, loading, error, createStaff, updateStaff, deleteStaff } = useStaff();

  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formData, setFormData] = useState<Partial<Staff>>({});
  const [showDialog, setShowDialog] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('vi-VN');
  };

  const getRoleName = (role: Staff['role']) => {
    switch (role) {
      case 'admin': return 'Quản lý';
      case 'cashier': return 'Thu ngân';
      case 'waiter': return 'Phục vụ';
      default: return role;
    }
  };

  const getRoleColor = (role: Staff['role']) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800';
      case 'cashier': return 'bg-blue-100 text-blue-800';
      case 'waiter': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleEdit = (staffMember: Staff) => {
    setEditingStaff(staffMember);
    setFormData({
      ...staffMember,
      startDate: staffMember.startDate
    });
    setIsAddingNew(false);
    setShowDialog(true);
  };

  const handleAddNew = () => {
    setIsAddingNew(true);
    setEditingStaff(null);
    setFormData({
      id: Date.now().toString(),
      name: '',
      role: 'waiter',
      phone: '',
      email: '',
      salary: 6500000,
      startDate: new Date(),
      isActive: true
    });
    setShowDialog(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.phone || !formData.email) return;

    const staffData: Omit<Staff, 'id'> = {
      name: formData.name,
      role: formData.role || 'waiter',
      phone: formData.phone,
      email: formData.email,
      salary: formData.salary || 0,
      startDate: formData.startDate || new Date(),
      isActive: formData.isActive !== undefined ? formData.isActive : true
    };

    const saveAction = isAddingNew 
      ? createStaff(staffData)
      : updateStaff(formData.id!, staffData);

    saveAction.then(() => {
      setEditingStaff(null);
      setIsAddingNew(false);
      setFormData({});
      setShowDialog(false);
    }).catch((err) => {
      alert('Lỗi: ' + err.message);
    });
  };

  const handleDelete = (staffId: string) => {
    if (confirm('Bạn có chắc muốn xóa nhân viên này?')) {
      deleteStaff(staffId).catch((err) => {
        alert('Lỗi: ' + err.message);
      });
    }
  };

  const handleCancel = () => {
    setEditingStaff(null);
    setIsAddingNew(false);
    setFormData({});
    setShowDialog(false);
  };

  const toggleActive = (staffId: string) => {
    const staffMember = staff.find(s => s.id === staffId);
    if (staffMember) {
      updateStaff(staffId, { isActive: !staffMember.isActive }).catch((err) => {
        alert('Lỗi: ' + err.message);
      });
    }
  };

  return (
    <div>
      {loading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Đang tải dữ liệu...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800">Lỗi: {error}</p>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Quản lý nhân viên</h2>
        <button
          onClick={handleAddNew}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Thêm nhân viên
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-blue-600">{staff.filter(s => s.isActive).length}</div>
          <div className="text-sm text-gray-600">Nhân viên đang làm</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-red-600">{staff.filter(s => s.role === 'admin').length}</div>
          <div className="text-sm text-gray-600">Quản lý</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-green-600">{staff.filter(s => s.role === 'waiter').length}</div>
          <div className="text-sm text-gray-600">Phục vụ</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-yellow-600">
            {formatPrice(staff.filter(s => s.isActive).reduce((sum, s) => sum + s.salary, 0))}
          </div>
          <div className="text-sm text-gray-600">Tổng lương/tháng</div>
        </div>
      </div>

      {/* Staff Form Dialog */}
      <StaffFormDialog
        isOpen={showDialog}
        isEditing={!isAddingNew}
        formData={formData}
        onFormDataChange={setFormData}
        onSave={handleSave}
        onCancel={handleCancel}
      />

      {/* Staff List */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nhân viên
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Chức vụ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Liên hệ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lương
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {staff.map((member) => (
                <tr key={member.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{member.name}</div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Từ {formatDate(member.startDate)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(member.role)}`}>
                      {getRoleName(member.role)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Phone className="w-3 h-3" />
                        {member.phone}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Mail className="w-3 h-3" />
                        {member.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium">{formatPrice(member.salary)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggleActive(member.id)}
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        member.isActive 
                          ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                          : 'bg-red-100 text-red-800 hover:bg-red-200'
                      }`}
                    >
                      {member.isActive ? 'Đang làm' : 'Nghỉ việc'}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(member)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(member.id)}
                        className="text-red-600 hover:text-red-800"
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