import { Link, Outlet, useLocation } from 'react-router-dom';
import { Button, Grid, Layout, Menu } from 'antd';
import { useAuth } from './AuthContext';

const items = [
  { key: '/admin/dishes', label: <Link to="/admin/dishes">Món ăn</Link> },
  { key: '/admin/shop', label: <Link to="/admin/shop">Quán & liên hệ</Link> },
];

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const { pathname } = useLocation();
  // Below the lg breakpoint the sidebar becomes a horizontal menu, leaving the full width to the content.
  const screens = Grid.useBreakpoint();
  const wide = screens.lg ?? window.matchMedia('(min-width: 992px)').matches;
  return (
    <Layout style={{ minHeight: '100vh' }}>
      {wide && (
        <Layout.Sider theme="light">
          <div style={{ padding: 16, fontWeight: 600 }}>Quản trị Phương Dung</div>
          <Menu mode="inline" selectedKeys={[pathname]} items={items} />
        </Layout.Sider>
      )}
      <Layout style={{ minWidth: 0 }}>
        <Layout.Header
          style={{
            background: '#fff', display: 'flex', justifyContent: 'flex-end', gap: 12, alignItems: 'center',
            paddingInline: wide ? 24 : 12,
          }}
        >
          {!wide && <strong style={{ marginRight: 'auto', whiteSpace: 'nowrap' }}>Quản trị</strong>}
          <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user?.email}
          </span>
          <Button onClick={logout}>Đăng xuất</Button>
        </Layout.Header>
        {!wide && <Menu mode="horizontal" selectedKeys={[pathname]} items={items} />}
        <Layout.Content style={{ padding: wide ? 24 : 12 }}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
}
