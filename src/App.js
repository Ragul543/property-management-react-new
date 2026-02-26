import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './components/admin/AdminLayout';
import CustomerLayout from './components/customer/CustomerLayout';

function App() {
  return (
    <Routes>
      {/* Admin routes - all internal tools */}
      <Route path="/admin/*" element={<AdminLayout />} />

      {/* Customer browsing routes - public property browsing */}
      <Route path="/browse/*" element={<CustomerLayout />} />

      {/* Redirect everything else to browse */}
      <Route path="*" element={<Navigate to="/browse" replace />} />
    </Routes>
  );
}

export default App;
