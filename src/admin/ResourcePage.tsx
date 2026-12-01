import { useCallback, useEffect, useState } from "react";
import {
  Button,
  Form,
  Image,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Space,
  Switch,
  Table,
  message,
} from "antd";
import { crud } from "./api";
import ImageUpload from "./ImageUpload";

export interface FieldDef {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "switch" | "image" | "select";
  options?: string[];
  min?: number;
  max?: number;
  required?: boolean;
  /** show as a table column */
  column?: boolean;
}

interface Props {
  resource: string;
  title: string;
  fields: FieldDef[];
}

export function FieldInput({
  f,
  ...props
}: {
  f: FieldDef;
  [key: string]: any;
}) {
  // `props` holds value, onChange and id injected by Form.Item
  switch (f.type) {
    case "textarea":
      return <Input.TextArea rows={3} {...props} />;
    case "number":
      return (
        <InputNumber
          style={{ width: "100%" }}
          min={f.min}
          max={f.max}
          {...props}
        />
      );
    case "select":
      return (
        <Select
          options={f.options?.map((o) => ({ value: o, label: o }))}
          {...props}
        />
      );
    case "image":
      return <ImageUpload {...(props as any)} />;
    default:
      return <Input {...props} />;
  }
}

/** One generic list + create/edit modal, driven entirely by `fields`. */
export default function ResourcePage({ resource, title, fields }: Props) {
  const api = crud(resource);
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any | null>(null); // {} = new
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setRows(await crud(resource).list());
    } catch (e) {
      message.error((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [resource]);

  useEffect(() => {
    load();
  }, [load]);

  const open = (row: any) => {
    setEditing(row);
    form.resetFields();
    form.setFieldsValue(row);
  };

  const save = async () => {
    const values = await form.validateFields();
    setSaving(true);
    try {
      if (editing?.id) await api.update(editing.id, values);
      else await api.create(values);
      message.success("Đã lưu");
      setEditing(null);
      load();
    } catch (e) {
      message.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    try {
      await api.remove(id);
      message.success("Đã xóa");
      load();
    } catch (e) {
      message.error((e as Error).message);
    }
  };

  const columns = [
    ...fields
      .filter((f) => f.column)
      .map((f) => ({
        title: f.label,
        dataIndex: f.name,
        render: (v: any) =>
          f.type === "image" ? (
            v ? (
              <Image src={v.url} width={56} />
            ) : null
          ) : f.type === "switch" ? (
            v ? (
              "Có"
            ) : (
              "Không"
            )
          ) : f.type === "number" ? (
            ((v ?? "").toLocaleString?.() ?? v)
          ) : (
            v
          ),
      })),
    {
      title: "",
      key: "actions",
      render: (_: unknown, row: any) => (
        <Space>
          <Button size="small" onClick={() => open(row)}>
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa mục này?"
            onConfirm={() => remove(row.id)}
          >
            <Button size="small" danger>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Space
        style={{
          marginBottom: 16,
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <h2 style={{ margin: 0 }}>{title}</h2>
        <Button type="primary" onClick={() => open({})}>
          Thêm
        </Button>
      </Space>
      <Table
        rowKey="id"
        loading={loading}
        dataSource={rows}
        columns={columns}
        scroll={{ x: true }}
      />
      <Modal
        open={!!editing}
        title={
          editing?.id
            ? `Sửa ${title.toLowerCase()}`
            : `Thêm ${title.toLowerCase()}`
        }
        onCancel={() => setEditing(null)}
        onOk={save}
        okText="Lưu"
        confirmLoading={saving}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            available: true,
            spicy: false,
            signature: false,
            order: 0,
          }}
        >
          {fields.map((f) => (
            <Form.Item
              key={f.name}
              name={f.name}
              label={f.label}
              valuePropName={f.type === "switch" ? "checked" : "value"}
              rules={
                f.required
                  ? [
                      {
                        required: true,
                        message: `${f.label} là trường bắt buộc`,
                      },
                    ]
                  : []
              }
            >
              {f.type === "switch" ? <Switch /> : <FieldInput f={f} />}
            </Form.Item>
          ))}
        </Form>
      </Modal>
    </>
  );
}
