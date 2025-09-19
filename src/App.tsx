import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { POS } from './pages/POS';
import { Admin } from './pages/Admin';
import { TestSupabase } from './pages/TestSupabase';
import { Settings } from 'lucide-react';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="relative">
            <POS />
            {/* Admin Button */}
            <div className="fixed top-4 right-4 z-50 flex gap-2">
              <Link
                to="/test-supabase"
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg shadow-lg transition-colors text-sm"
                title="Test Supabase"
              >
                Test DB
              </Link>
              <Link
                to="/admin"
                className="bg-gray-800 hover:bg-gray-900 text-white p-3 rounded-full shadow-lg transition-colors"
                title="Vào trang quản lý"
              >
                <Settings className="w-5 h-5" />
              </Link>
            </div>
          </div>
        } />
        <Route path="/admin" element={<Admin />} />
        <Route path="/test-supabase" element={<TestSupabase />} />
      </Routes>
    </Router>
  );
}

export default App;