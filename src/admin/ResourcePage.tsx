import { useCallback, useEffect, useRef, useState } from "react";
import {
  Button,
  Form,
  Grid,
  Image,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Space,
  Switch,
  Table,
  Typography,
  message,
} from "antd";
import { crud } from "./api";
import ImageUpload from "./ImageUpload";
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { DragHandle, SortableRow } from "./SortableRow";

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
  /** hide this column on phones and portrait tablets (it is still editable in the form) */
  wideOnly?: boolean;
}

interface Props {
  resource: string;
  title: string;
  fields: FieldDef[];
  /** enable drag-and-drop ordering, persisted in `orderField` */
  sortable?: boolean;
  orderField?: string;
}

const byOrder = (field: string) => (a: any, b: any) =>
  (a[field] ?? 0) - (b[field] ?? 0);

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
export default function ResourcePage({
  resource,
  title,
  fields,
  sortable = false,
  orderField = "order",
}: Props) {
  const api = crud(resource);
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any | null>(null); // {} = new
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();
  const reordering = useRef(false);
  const wide = Grid.useBreakpoint().lg;
  // small distance so clicks on the handle aren't treated as drags
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await crud(resource).list();
      setRows(sortable ? [...data].sort(byOrder(orderField)) : data);
    } catch (e) {
      message.error((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [resource, sortable, orderField]);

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
      if (editing?.id) {
        // keep fields that aren't in the form (e.g. the sort order)
        const { id, ...existing } = editing;
        await api.update(id, { ...existing, ...values });
      } else {
        // new rows go to the end of the list
        await api.create(
          sortable ? { ...values, [orderField]: rows.length } : values,
        );
      }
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

  const onDragEnd = async ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id || reordering.current) return;
    const from = rows.findIndex((r) => r.id === active.id);
    const to = rows.findIndex((r) => r.id === over.id);
    if (from < 0 || to < 0) return;

    const next = arrayMove(rows, from, to).map((r, i) => ({
      ...r,
      [orderField]: i,
    }));
    const previous = new Map(rows.map((r) => [r.id, r[orderField]]));
    const changed = next.filter((r) => previous.get(r.id) !== r[orderField]);

    setRows(next); // optimistic
    reordering.current = true;
    try {
      await Promise.all(
        changed.map(({ id, ...data }) => api.update(id, data)),
      );
      message.success("Đã cập nhật thứ tự");
    } catch (e) {
      message.error((e as Error).message);
      load(); // roll back to the server's order
    } finally {
      reordering.current = false;
    }
  };

  const columns = [
    ...(sortable
      ? [{ key: "sort", width: 40, render: () => <DragHandle /> }]
      : []),
    ...fields
      .filter((f) => f.column)
      .map((f) => ({
        title: f.label,
        dataIndex: f.name,
        responsive: f.wideOnly ? ["lg" as const] : undefined,
        render: (v: any) =>
          f.type === "image" ? (
            v ? (
              <Image src={v.url} width={48} />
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
      width: 1, // as narrow as its buttons
      render: (_: unknown, row: any) => (
        <Space direction={wide ? "horizontal" : "vertical"}>
          <Button onClick={() => open(row)}>
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa mục này?"
            onConfirm={() => remove(row.id)}
          >
            <Button danger>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <h2 style={{ margin: 0 }}>{title}</h2>
        <Button type="primary" onClick={() => open({})}>
          Thêm
        </Button>
      </div>
      {sortable && (
        <Typography.Paragraph type="secondary">
          Kéo biểu tượng ⠿ để sắp xếp thứ tự hiển thị trên thực đơn.
        </Typography.Paragraph>
      )}
      {sortable ? (
        <DndContext
          sensors={sensors}
          modifiers={[restrictToVerticalAxis]}
          collisionDetection={closestCenter}
          onDragEnd={onDragEnd}
        >
          <SortableContext
            items={rows.map((r) => r.id)}
            strategy={verticalListSortingStrategy}
          >
            <Table
              rowKey="id"
              loading={loading}
              dataSource={rows}
              columns={columns}
              components={{ body: { row: SortableRow } }}
              pagination={false} // dragging across pages isn't possible
              scroll={{ x: true }}
              size={wide ? "middle" : "small"}
            />
          </SortableContext>
        </DndContext>
      ) : (
        <Table
          rowKey="id"
          loading={loading}
          dataSource={rows}
          columns={columns}
          scroll={{ x: true }}
          size={wide ? "middle" : "small"}
        />
      )}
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
            signature: false,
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
