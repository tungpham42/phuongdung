import { Link, Outlet, useLocation } from 'react-router-dom';
import { Button, Layout, Menu } from 'antd';
import { useAuth } from './AuthContext';

const items = [
  { key: '/admin/dishes', label: <Link to="/admin/dishes">Món ăn</Link> },
  { key: '/admin/shop', label: <Link to="/admin/shop">Quán & liên hệ</Link> },
];

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const { pathname } = useLocation();
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Layout.Sider breakpoint="md" collapsedWidth={0} theme="light">
        <div style={{ padding: 16, fontWeight: 600 }}>Quản trị Phương Dung</div>
        <Menu mode="inline" selectedKeys={[pathname]} items={items} />
      </Layout.Sider>
      <Layout>
        <Layout.Header
          style={{ background: '#fff', display: 'flex', justifyContent: 'flex-end', gap: 12, alignItems: 'center' }}
        >
          <span>{user?.email}</span>
          <Button onClick={logout}>Đăng xuất</Button>
        </Layout.Header>
        <Layout.Content style={{ padding: 24 }}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
}
