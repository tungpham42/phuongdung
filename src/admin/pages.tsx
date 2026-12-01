import { useEffect, useState } from 'react';
import { Button, Form, Input, InputNumber, Spin, message } from 'antd';
import { api } from './api';
import ResourcePage, { FieldDef } from './ResourcePage';

// Mirrors Dish / Category in src/data.ts
const dishFields: FieldDef[] = [
  { name: 'image', label: 'Hình ảnh', type: 'image', column: true },
  { name: 'name', label: 'Tên món', type: 'text', required: true, column: true },
  { name: 'category', label: 'Danh mục', type: 'select', required: true, column: true,
    options: ['Bún bò', 'Ăn kèm', 'Đồ uống'] },
  { name: 'price', label: 'Giá (VNĐ)', type: 'number', required: true, column: true, min: 0 },
  { name: 'description', label: 'Mô tả', type: 'textarea' },
  { name: 'spicy', label: 'Cay', type: 'switch' },
  { name: 'signature', label: 'Món đặc trưng', type: 'switch', column: true },
  { name: 'available', label: 'Hiển thị trên thực đơn', type: 'switch', column: true },
  { name: 'order', label: 'Thứ tự sắp xếp (số nhỏ xếp trước)', type: 'number' },
];

export const DishesPage = () => <ResourcePage resource="dishes" title="Món ăn" fields={dishFields} />;

// Mirrors Shop in src/shop.ts (tel + map link are derived from phone + address)
const shopFields: { name: string; label: string; hours?: boolean; help?: string }[] = [
  { name: 'name', label: 'Tên quán' },
  { name: 'address', label: 'Địa chỉ', help: 'Liên kết Google Maps được tạo từ địa chỉ này.' },
  { name: 'phone', label: 'Số điện thoại', help: 'Liên kết chạm để gọi được tạo từ số điện thoại này.' },
  { name: 'hours', label: 'Giờ mở cửa (nội dung hiển thị cho khách)' },
  { name: 'openHour', label: 'Mở cửa lúc (giờ, 0–23)', hours: true },
  { name: 'closeHour', label: 'Đóng cửa lúc (giờ, 1–24)', hours: true },
  { name: 'email', label: 'Email' },
  { name: 'zalo', label: 'Zalo' },
  { name: 'facebook', label: 'Liên kết Facebook' },
  { name: 'instagram', label: 'Liên kết Instagram' },
  { name: 'tiktok', label: 'Liên kết TikTok' },
];

export function ShopPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api('/api/admin/shop')
      .then((d) => form.setFieldsValue(d))
      .catch((e) => message.error(e.message))
      .finally(() => setLoading(false));
  }, [form]);

  const save = async (values: unknown) => {
    setSaving(true);
    try {
      await api('/api/admin/shop', { method: 'PUT', body: JSON.stringify(values) });
      message.success('Đã lưu');
    } catch (e) { message.error((e as Error).message); }
    finally { setSaving(false); }
  };

  if (loading) return <Spin />;
  return (
    <Form form={form} layout="vertical" style={{ maxWidth: 560 }} onFinish={save}>
      <h2>Quán & liên hệ</h2>
      {shopFields.map((f) => (
        <Form.Item
          key={f.name}
          name={f.name}
          label={f.label}
          extra={f.help}
          rules={['name', 'address', 'phone'].includes(f.name) ? [{ required: true }] : []}
        >
          {f.hours ? <InputNumber min={0} max={24} style={{ width: 120 }} /> : <Input />}
        </Form.Item>
      ))}
      <Button type="primary" htmlType="submit" loading={saving}>Lưu thay đổi</Button>
    </Form>
  );
}
