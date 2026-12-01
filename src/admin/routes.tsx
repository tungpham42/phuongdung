import { Navigate, Route } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import LoginPage from './LoginPage';
import RequireAdmin from './RequireAdmin';
import { DishesPage, GalleryPage, ShopPage } from './pages';

/** Drop into <Routes>{adminRoutes}...</Routes>, OUTSIDE the public header/footer layout. */
export const adminRoutes = (
  <>
    <Route path="/admin/login" element={<LoginPage />} />
    <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
      <Route index element={<Navigate to="dishes" replace />} />
      <Route path="dishes" element={<DishesPage />} />
      <Route path="gallery" element={<GalleryPage />} />
      <Route path="shop" element={<ShopPage />} />
    </Route>
  </>
);
