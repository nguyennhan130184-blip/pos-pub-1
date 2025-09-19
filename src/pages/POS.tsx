import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { TabNavigation } from '../components/TabNavigation';
import { TableGrid } from '../components/TableGrid';
import { MenuCategory } from '../components/MenuCategory';
import { OrderSummary } from '../components/OrderSummary';
import { SearchBar } from '../components/SearchBar';
import { TableActions } from '../components/TableActions';
import { menuItems } from '../data/menu';
import { useTableOrders } from '../hooks/useTableOrders';
import { useSearch } from '../hooks/useSearch';

export const POS: React.FC = () => {
  const [products, setProducts] = useState(menuItems);
  const [showTableActions, setShowTableActions] = useState<number | null>(null);

  const {
    tables,
    confirmedOrders,
    selectedTable,
    activeTab,
    getTableOrder,
    addToOrder,
    updateQuantity,
    removeItem,
    clearTable,
    confirmOrder,
    checkout,
    selectTable,
    switchToMenu,
    switchToTables,
    setActiveTab,
    moveTable,
    mergeTables
  } = useTableOrders();

  const {
    searchTerm,
    setSearchTerm,
    filteredByCategory,
    hasResults,
    totalResults
  } = useSearch(products);

  // Update clock every second
  const [currentTime, setCurrentTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentTableOrder = selectedTable ? getTableOrder(selectedTable) : [];
  const currentTable = selectedTable ? tables.find(t => t.tableNumber === selectedTable) : null;
  const currentTableStatus = currentTable?.status || 'draft';
  const tablesWithOrders = tables.filter(table => table.items.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-yellow-50">
      <Header 
        selectedTable={selectedTable}
        totalTables={tablesWithOrders.length}
      />

      <TabNavigation
        activeTab={activeTab}
        selectedTable={selectedTable}
        onTabChange={setActiveTab}
      />

      <main className="container mx-auto px-4 py-8">
        {activeTab === 'tables' && (
          <TableGrid
            tables={tables}
            selectedTable={selectedTable}
            onSelectTable={selectTable}
            onSwitchToMenu={switchToMenu}
            onTableAction={setShowTableActions}
          />
        )}

        {activeTab === 'menu' && selectedTable && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Menu Section */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                  🍺 Menu Quán Nhậu - Bàn {selectedTable} 🍺
                </h1>

                <SearchBar
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  placeholder="Tìm kiếm món ăn, đồ uống..."
                />

                {!hasResults && searchTerm ? (
                  <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">🔍</div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">
                      Không tìm thấy món nào
                    </h3>
                    <p className="text-gray-500">
                      Thử tìm kiếm với từ khóa khác hoặc{' '}
                      <button
                        onClick={() => setSearchTerm('')}
                        className="text-red-600 hover:text-red-700 underline"
                      >
                        xem tất cả menu
                      </button>
                    </p>
                  </div>
                ) : (
                  <>
                    {searchTerm && (
                      <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
                        <p className="text-red-700 font-medium">
                          Tìm thấy {totalResults} món phù hợp với "{searchTerm}"
                        </p>
                      </div>
                    )}

                    <MenuCategory
                      title="🍺 Đồ Uống - Bia Rượu"
                      items={filteredByCategory.drinks}
                      onAddToOrder={(item, variantId) => addToOrder(item, selectedTable, variantId)}
                      isSearchResult={!!searchTerm}
                    />

                    <MenuCategory
                      title="🍲 Món Chính"
                      items={filteredByCategory.food}
                      onAddToOrder={(item, variantId) => addToOrder(item, selectedTable, variantId)}
                      isSearchResult={!!searchTerm}
                    />

                    <MenuCategory
                      title="🥘 Đồ Nhậu - Ăn Vặt"
                      items={filteredByCategory.snacks}
                      onAddToOrder={(item, variantId) => addToOrder(item, selectedTable, variantId)}
                      isSearchResult={!!searchTerm}
                    />
                  </>
                )}
              </div>
            </div>

            {/* Order Summary Section */}
            <div className="lg:col-span-1">
              <OrderSummary
                orderItems={currentTableOrder}
                tableNumber={selectedTable}
                tableStatus={currentTableStatus}
                onUpdateQuantity={(itemId, quantity) => updateQuantity(itemId, quantity, selectedTable)}
                onRemoveItem={(itemId) => removeItem(itemId, selectedTable)}
                onConfirmOrder={() => confirmOrder(selectedTable)}
                onCheckout={() => checkout(selectedTable)}
                onClearOrder={() => clearTable(selectedTable)}
                onBackToTables={switchToTables}
              />
            </div>
          </div>
        )}
      </main>

      {/* Table Actions Modal */}
      {showTableActions && (
        <TableActions
          tables={tables}
          selectedTable={showTableActions}
          onMoveTable={moveTable}
          onMergeTables={mergeTables}
          onClose={() => setShowTableActions(null)}
        />
      )}

      {/* Footer */}
      <footer className="bg-red-800 text-white text-center py-4 mt-12">
        <p className="text-red-200">
          © 2025 Quán Nhậu Sài Gòn - Hệ thống POS
        </p>
      </footer>
    </div>
  );
};