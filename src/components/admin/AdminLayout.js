import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AdminLogin from './AdminLogin';
import AdminSidebar from './AdminSidebar';
import AdminDashboard from './AdminDashboard';
import PropertyForm from './PropertyForm';
import PropertyList from './PropertyList';
import Dashboard from '../Dashboard';
import Properties from '../Properties';
import PropertyDetail from '../PropertyDetail';
import Tenants from '../Tenants';
import Analytics from '../Analytics';
import Settings from '../Settings';
import CRMEnquiries from './CRMEnquiries';
import '../../styles/admin.css';

export default function AdminLayout() {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem('adminAuth') === 'true'
  );

  if (!authed) {
    return <AdminLogin onLogin={() => setAuthed(true)} />;
  }

  return (
    <div className="admin-theme">
      <AdminSidebar />
      <main className="admin-main">
        <AnimatePresence mode="wait">
          <Routes>
            <Route index element={<AdminDashboard />} />
            <Route path="add" element={<PropertyForm />} />
            <Route path="edit/:id" element={<PropertyForm />} />
            <Route path="list" element={<PropertyList />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="properties" element={<Properties />} />
            <Route path="properties/:id" element={<PropertyDetail />} />
            <Route path="tenants" element={<Tenants />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
            <Route path="crm" element={<CRMEnquiries />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}
