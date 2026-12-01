import { useEffect, useState } from 'react';
import { Button, Form, Input, InputNumber, Spin, message } from 'antd';
import { api } from './api';
import ResourcePage, { FieldDef } from './ResourcePage';

// Mirrors Dish / Category in src/data.ts
const dishFields: FieldDef[] = [
  { name: 'image', label: 'Photo', type: 'image', column: true },
  { name: 'name', label: 'Name', type: 'text', required: true, column: true },
  { name: 'category', label: 'Category', type: 'select', required: true, column: true,
    options: ['Bún bò', 'Ăn kèm', 'Đồ uống'] },
  { name: 'price', label: 'Price (VND)', type: 'number', required: true, column: true, min: 0 },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'spicy', label: 'Spicy', type: 'switch' },
  { name: 'signature', label: 'Signature dish', type: 'switch', column: true },
  { name: 'available', label: 'Shown on menu', type: 'switch', column: true },
  { name: 'order', label: 'Sort order (low first)', type: 'number' },
];

export const DishesPage = () => <ResourcePage resource="dishes" title="Dishes" fields={dishFields} />;

// Mirrors SHOP in src/shop.ts (tel + map link are derived from phone + address)
const shopFields: { name: string; label: string; hours?: boolean; help?: string }[] = [
  { name: 'name', label: 'Shop name' },
  { name: 'address', label: 'Address', help: 'The Google Maps link is generated from this.' },
  { name: 'phone', label: 'Phone', help: 'The tap-to-call link is generated from this.' },
  { name: 'hours', label: 'Opening hours (text shown to visitors)' },
  { name: 'openHour', label: 'Opens at (hour, 0–23)', hours: true },
  { name: 'closeHour', label: 'Closes at (hour, 1–24)', hours: true },
  { name: 'email', label: 'Email' },
  { name: 'zalo', label: 'Zalo' },
  { name: 'facebook', label: 'Facebook URL' },
  { name: 'instagram', label: 'Instagram URL' },
  { name: 'tiktok', label: 'TikTok URL' },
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
      message.success('Saved');
    } catch (e) { message.error((e as Error).message); }
    finally { setSaving(false); }
  };

  if (loading) return <Spin />;
  return (
    <Form form={form} layout="vertical" style={{ maxWidth: 560 }} onFinish={save}>
      <h2>Shop & contact</h2>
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
      <Button type="primary" htmlType="submit" loading={saving}>Save changes</Button>
    </Form>
  );
}
