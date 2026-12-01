import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import AdminLayout from './AdminLayout';
import LoginPage from './LoginPage';
import RequireAdmin from './RequireAdmin';
import { DishesPage, ShopPage } from './pages';

/** Mounted lazily at /admin/* so none of this ships in the public bundle. */
export default function AdminApp() {
  return (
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
  );
}
