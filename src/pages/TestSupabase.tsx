import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Database, CheckCircle, XCircle, Loader } from 'lucide-react';

export const TestSupabase: React.FC = () => {
  const [connectionStatus, setConnectionStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [data, setData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      setConnectionStatus('loading');
      setError(null);

      // Test connection by fetching data from each table
      console.log('Testing Supabase connection...');

      // Test products table
      const { data: products, error: productsError } = await supabase
        .from('products')
        .select('*')
        .limit(5);

      if (productsError) {
        throw new Error(`Products error: ${productsError.message}`);
      }

      // Test categories table
      const { data: categories, error: categoriesError } = await supabase
        .from('categories')
        .select('*')
        .limit(5);

      if (categoriesError) {
        throw new Error(`Categories error: ${categoriesError.message}`);
      }

      // Test tables table
      const { data: tables, error: tablesError } = await supabase
        .from('tables')
        .select('*')
        .limit(5);

      if (tablesError) {
        throw new Error(`Tables error: ${tablesError.message}`);
      }

      // Test orders table
      const { data: orders, error: ordersError } = await supabase
        .from('orders')
        .select('*')
        .limit(5);

      if (ordersError) {
        throw new Error(`Orders error: ${ordersError.message}`);
      }

      setData([
        { table: 'products', count: products?.length || 0, data: products },
        { table: 'categories', count: categories?.length || 0, data: categories },
        { table: 'tables', count: tables?.length || 0, data: tables },
        { table: 'orders', count: orders?.length || 0, data: orders }
      ]);

      setConnectionStatus('success');
      console.log('Supabase connection successful!');
    } catch (err) {
      console.error('Supabase connection error:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      setConnectionStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <Database className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-800">Test Kết Nối Supabase</h1>
          </div>

          {/* Connection Status */}
          <div className="mb-6 p-4 rounded-lg border">
            <div className="flex items-center gap-3">
              {connectionStatus === 'loading' && (
                <>
                  <Loader className="w-5 h-5 text-blue-600 animate-spin" />
                  <span className="text-blue-600 font-medium">Đang kiểm tra kết nối...</span>
                </>
              )}
              {connectionStatus === 'success' && (
                <>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-green-600 font-medium">Kết nối thành công!</span>
                </>
              )}
              {connectionStatus === 'error' && (
                <>
                  <XCircle className="w-5 h-5 text-red-600" />
                  <span className="text-red-600 font-medium">Lỗi kết nối</span>
                </>
              )}
            </div>
            
            {error && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
                <strong>Chi tiết lỗi:</strong> {error}
              </div>
            )}
          </div>

          {/* Data Tables */}
          {connectionStatus === 'success' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800">Dữ liệu từ Database</h2>
              
              {data.map((tableData) => (
                <div key={tableData.table} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-medium text-gray-800 capitalize">
                      Bảng: {tableData.table}
                    </h3>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                      {tableData.count} bản ghi
                    </span>
                  </div>
                  
                  {tableData.data && tableData.data.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            {Object.keys(tableData.data[0]).map((key) => (
                              <th key={key} className="px-3 py-2 text-left font-medium text-gray-700">
                                {key}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableData.data.map((row, index) => (
                            <tr key={index} className="border-t border-gray-200">
                              {Object.values(row).map((value, cellIndex) => (
                                <td key={cellIndex} className="px-3 py-2 text-gray-600">
                                  {value !== null ? String(value) : 'null'}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">Không có dữ liệu</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Retry Button */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={testConnection}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Kiểm tra lại
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};