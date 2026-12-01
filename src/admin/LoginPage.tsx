import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Alert, Button, Card, Form, Input, Typography } from 'antd';
import { useAuth } from './AuthContext';

export default function LoginPage() {
  const { login, logout, user, isAdmin } = useAuth();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user && isAdmin) return <Navigate to="/admin" replace />;

  const onFinish = async (v: { email: string; password: string }) => {
    setBusy(true);
    setError('');
    try {
      await login(v.email, v.password);
    } catch {
      setError('Email hoặc mật khẩu không đúng.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 16 }}>
      <Card style={{ width: '100%', maxWidth: 360 }}>
        <Typography.Title level={4}>Đăng nhập quản trị</Typography.Title>
        {user && !isAdmin && (
          <Alert
            type="warning"
            showIcon
            style={{ marginBottom: 16 }}
            message="Tài khoản này không có quyền quản trị."
            action={<Button size="small" onClick={logout}>Đăng xuất</Button>}
          />
        )}
        {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 16 }} />}
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input autoComplete="username" />
          </Form.Item>
          <Form.Item name="password" label="Mật khẩu" rules={[{ required: true }]}>
            <Input.Password autoComplete="current-password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={busy} block>Đăng nhập</Button>
        </Form>
      </Card>
    </div>
  );
}
