import React from 'react';
import { MenuItem } from '../types';
import { Plus } from 'lucide-react';

interface MenuCategoryProps {
  title: string;
  items: MenuItem[];
  onAddToOrder: (item: MenuItem, variantId?: string) => void;
  isSearchResult?: boolean;
}

export const MenuCategory: React.FC<MenuCategoryProps> = ({ 
  title, 
  items, 
  onAddToOrder,
  isSearchResult = false
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleAddToOrder = (item: MenuItem, variantId?: string) => {
    onAddToOrder(item, variantId);
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-red-800 mb-4 border-b-2 border-red-200 pb-2">
        {title} {isSearchResult && <span className="text-lg text-gray-600">({items.length} món)</span>}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div 
            key={item.id} 
            className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow border border-gray-200"
          >
            <div className="mb-3">
              <h3 className="font-semibold text-gray-800 text-lg">{item.name}</h3>
              {item.description && (
                <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
            
            {/* Single price item */}
            {item.price && !item.variants && (
              <>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xl font-bold text-red-600">
                    {formatPrice(item.price)}
                  </span>
                </div>
                <button
                  onClick={() => handleAddToOrder(item)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Thêm vào đơn
                </button>
              </>
            )}
            
            {/* Multiple variants */}
            {item.variants && (
              <div className="space-y-2">
                {item.variants.map((variant) => (
                  <div key={variant.id} className="border border-gray-200 rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium text-gray-700">{variant.name}</h4>
                        {variant.description && (
                          <p className="text-gray-500 text-xs">{variant.description}</p>
                        )}
                      </div>
                      <span className="text-lg font-bold text-red-600">
                        {formatPrice(variant.price)}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAddToOrder(item, variant.id)}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-1.5 px-3 rounded text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                      Thêm {variant.name}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};