import React, { useState } from 'react';
import { MenuItem, MenuVariant } from '../../types';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { useProducts } from '../../hooks/useSupabaseData';

interface ProductFormDialogProps {
  isOpen: boolean;
  isEditing: boolean;
  formData: Partial<MenuItem>;
  onFormDataChange: (data: Partial<MenuItem>) => void;
  onSave: () => void;
  onCancel: () => void;
  onAddVariant: () => void;
  onUpdateVariant: (index: number, field: keyof MenuVariant, value: string | number) => void;
  onRemoveVariant: (index: number) => void;
}

const ProductFormDialog: React.FC<ProductFormDialogProps> = ({
  isOpen,
  isEditing,
  formData,
  onFormDataChange,
  onSave,
  onCancel,
  onAddVariant,
  onUpdateVariant,
  onRemoveVariant
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">
            {isEditing ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Tên sản phẩm</label>
            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) => onFormDataChange({ ...formData, name: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Danh mục</label>
            <select
              value={formData.category || 'food'}
              onChange={(e) => onFormDataChange({ ...formData, category: e.target.value as any })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
            >
              <option value="drinks">Đồ uống</option>
              <option value="food">Món chính</option>
              <option value="snacks">Đồ nhậu</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => onFormDataChange({ ...formData, description: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
              rows={2}
            />
          </div>

          {(!formData.variants || formData.variants.length === 0) && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Giá (VND)</label>
              <input
                type="number"
                value={formData.price || 0}
                onChange={(e) => onFormDataChange({ ...formData, price: parseInt(e.target.value) })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            </div>
          )}
        </div>

        {/* Variants Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-gray-700">Lựa chọn kích cỡ</h4>
            <button
              onClick={onAddVariant}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Thêm lựa chọn
            </button>
          </div>

          {formData.variants?.map((variant, index) => (
            <div key={variant.id} className="border border-gray-200 rounded-lg p-3 mb-2">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Tên lựa chọn"
                  value={variant.name}
                  onChange={(e) => onUpdateVariant(index, 'name', e.target.value)}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                />
                <input
                  type="number"
                  placeholder="Giá"
                  value={variant.price}
                  onChange={(e) => onUpdateVariant(index, 'price', parseInt(e.target.value))}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Mô tả"
                    value={variant.description || ''}
                    onChange={(e) => onUpdateVariant(index, 'description', e.target.value)}
                    className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm"
                  />
                  <button
                    onClick={() => onRemoveVariant(index)}
                    className="text-red-500 hover:text-red-700 px-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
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

interface ProductManagementProps {
  // Props are now handled by the hook
}

export const ProductManagement: React.FC<ProductManagementProps> = ({
}) => {
  const { products, loading, error, createProduct, updateProduct, deleteProduct } = useProducts();
  const [editingProduct, setEditingProduct] = useState<MenuItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formData, setFormData] = useState<Partial<MenuItem>>({});
  const [showDialog, setShowDialog] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleEdit = (product: MenuItem) => {
    setEditingProduct(product);
    setFormData(product);
    setIsAddingNew(false);
    setShowDialog(true);
  };

  const handleAddNew = () => {
    setIsAddingNew(true);
    setEditingProduct(null);
    setFormData({
      id: Date.now().toString(),
      name: '',
      category: 'food',
      description: '',
      price: 0,
      variants: []
    });
    setShowDialog(true);
  };

  const handleSave = () => {
    if (!formData.name) return;

    const productData: Omit<MenuItem, 'id'> = {
      name: formData.name!,
      category: formData.category || 'food',
      description: formData.description,
      price: formData.variants && formData.variants.length > 0 ? undefined : formData.price,
      variants: formData.variants
    };

    const saveAction = isAddingNew 
      ? createProduct(productData)
      : updateProduct(formData.id!, productData);

    saveAction.then(() => {
      setEditingProduct(null);
      setIsAddingNew(false);
      setFormData({});
      setShowDialog(false);
    }).catch((err) => {
      alert('Lỗi: ' + err.message);
    });
  };

  const handleDelete = (productId: string) => {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      deleteProduct(productId).catch((err) => {
        alert('Lỗi: ' + err.message);
      });
    }
  };

  const handleCancel = () => {
    setEditingProduct(null);
    setIsAddingNew(false);
    setFormData({});
    setShowDialog(false);
  };

  const addVariant = () => {
    const newVariant: MenuVariant = {
      id: Date.now().toString(),
      name: '',
      price: 0,
      description: ''
    };
    setFormData({
      ...formData,
      variants: [...(formData.variants || []), newVariant]
    });
  };

  const updateVariant = (index: number, field: keyof MenuVariant, value: string | number) => {
    const updatedVariants = [...(formData.variants || [])];
    updatedVariants[index] = { ...updatedVariants[index], [field]: value };
    setFormData({ ...formData, variants: updatedVariants });
  };

  const removeVariant = (index: number) => {
    const updatedVariants = formData.variants?.filter((_, i) => i !== index) || [];
    setFormData({ ...formData, variants: updatedVariants });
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
        <h2 className="text-2xl font-bold text-gray-800">Quản lý sản phẩm</h2>
        <button
          onClick={handleAddNew}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Thêm sản phẩm
        </button>
      </div>

      {/* Product Form Dialog */}
      <ProductFormDialog
        isOpen={showDialog}
        isEditing={!isAddingNew}
        formData={formData}
        onFormDataChange={setFormData}
        onSave={handleSave}
        onCancel={handleCancel}
        onAddVariant={addVariant}
        onUpdateVariant={updateVariant}
        onRemoveVariant={removeVariant}
      />

      {/* Products List */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sản phẩm
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Danh mục
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Giá
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{product.name}</div>
                      {product.description && (
                        <div className="text-sm text-gray-500">{product.description}</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      product.category === 'drinks' ? 'bg-blue-100 text-blue-800' :
                      product.category === 'food' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {product.category === 'drinks' ? 'Đồ uống' :
                       product.category === 'food' ? 'Món chính' : 'Đồ nhậu'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {product.variants && product.variants.length > 0 ? (
                      <div className="space-y-1">
                        {product.variants.map((variant) => (
                          <div key={variant.id} className="text-sm">
                            <span className="font-medium">{variant.name}:</span> {formatPrice(variant.price)}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="font-medium">{formatPrice(product.price || 0)}</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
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