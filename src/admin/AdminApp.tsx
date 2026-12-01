import { Navigate, Route, Routes } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import { AuthProvider } from './AuthContext';
import AdminLayout from './AdminLayout';
import LoginPage from './LoginPage';
import RequireAdmin from './RequireAdmin';
import { DishesPage, ShopPage } from './pages';

/** Mounted lazily at /admin/* so none of this ships in the public bundle. */
export default function AdminApp() {
  // Vietnamese for Ant Design's built-in texts (modal buttons, empty table, form validation...)
  return (
    <ConfigProvider locale={viVN}>
      <AuthProvider>
        <Routes>
          <Route path="login" element={<LoginPage />} />
          <Route element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
            <Route index element={<Navigate to="dishes" replace />} />
            <Route path="dishes" element={<DishesPage />} />
            <Route path="shop" element={<ShopPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </ConfigProvider>
  );
}
