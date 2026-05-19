import { Routes, Route, Navigate } from 'react-router-dom';
import CustomerRegister from '../pages/customer/CustomerRegister';
import CustomerLogin from '../pages/customer/CustomerLogin';
import CustomerMenu from '../pages/customer/CustomerMenu';
import CustomerCart from '../pages/customer/CustomerCart';
import CustomerCheckout from '../pages/customer/CustomerCheckout';
import CustomerProfile from '../pages/customer/CustomerProfile';
import CustomerNotification from '../pages/customer/CustomerNotification';
import CustomerMessages from '../pages/customer/CustomerMessages';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/register" element={<CustomerRegister />} />
      <Route path="/login" element={<CustomerLogin />} />
      <Route path="/menu" element={<CustomerMenu />} />
      <Route path="/cart" element={<CustomerCart />} />
      <Route path="/checkout" element={<CustomerCheckout />} />
      <Route path="/profile" element={<CustomerProfile />} />
      <Route path="/notification" element={<CustomerNotification />} />
      <Route path="/messages" element={<CustomerMessages />} />
    </Routes>
  );
}
