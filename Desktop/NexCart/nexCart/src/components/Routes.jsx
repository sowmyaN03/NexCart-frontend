import React from 'react';
import { Routes as RouterRoutes, Route } from 'react-router-dom';
import UserLogin from './UserLogin';
import UserRegistration from './UserRegistration';
import CustomerHomePage from './CustomerHomePage';
import CartPage from './CartPage';
import OrdersPage from './OrdersPage';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import AddProductPage from './AddProductPage';
import DeleteProductPage from './DeleteProductPage';
import ViewUserPage from './ViewUserPage';
import ModifyUserPage from './ModifyUserPage';
import MonthlyBusinessPage from './MonthlyBusinessPage';
import DailyBusinessPage from './DailyBusinessPage';
import YearlyBusinessPage from './YearlyBusinessPage';
import OverallBusinessPage from './OverallBusinessPage';

const AppRoutes = () => {
  return (
    <RouterRoutes>
      <Route path="/" element={<UserLogin />} />
      <Route path="/login" element={<UserLogin />} />
      <Route path="/register" element={<UserRegistration />} />
      <Route path="/home" element={<CustomerHomePage />} />
      <Route path="/customerhome" element={<CustomerHomePage />} />
      <Route path="/UserCartPage" element={<CartPage />} />
      <Route path="/orders" element={<OrdersPage />} />
      
      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      
      {/* Admin Feature Pages */}
      <Route path="/admin/add-product" element={<AddProductPage />} />
      <Route path="/admin/delete-product" element={<DeleteProductPage />} />
      <Route path="/admin/view-user" element={<ViewUserPage />} />
      <Route path="/admin/modify-user" element={<ModifyUserPage />} />
      <Route path="/admin/monthly-business" element={<MonthlyBusinessPage />} />
      <Route path="/admin/daily-business" element={<DailyBusinessPage />} />
      <Route path="/admin/yearly-business" element={<YearlyBusinessPage />} />
      <Route path="/admin/overall-business" element={<OverallBusinessPage />} />
    </RouterRoutes>
  );
};

export default AppRoutes;
