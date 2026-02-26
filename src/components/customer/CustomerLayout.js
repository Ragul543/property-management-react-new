import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import CustomerNavbar from './CustomerNavbar';
import CustomerPropertyBrowse from './CustomerPropertyBrowse';
import CustomerPropertyDetail from './CustomerPropertyDetail';
import '../../styles/customer.css';

export default function CustomerLayout() {
  return (
    <div className="customer-theme">
      <CustomerNavbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route index element={<CustomerPropertyBrowse />} />
          <Route path=":id" element={<CustomerPropertyDetail />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
