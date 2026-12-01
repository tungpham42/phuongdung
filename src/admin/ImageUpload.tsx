import { useState } from 'react';
import { Button, Image, Space, Upload, message } from 'antd';
import type { UploadProps } from 'antd';
import { api } from './api';

export interface CloudImage { url: string; publicId: string }

interface Props { value?: CloudImage | null; onChange?: (v: CloudImage | null) => void }

/** Signed direct upload: browser -> Cloudinary, signature minted by /api/admin/cloudinary-sign. */
export default function ImageUpload({ value, onChange }: Props) {
  const [uploading, setUploading] = useState(false);

  const customRequest: UploadProps['customRequest'] = async ({ file, onSuccess, onError }) => {
    setUploading(true);
    try {
      const sig = await api('/api/admin/cloudinary-sign', { method: 'POST' });
      const fd = new FormData();
      fd.append('file', file as Blob);
      fd.append('api_key', sig.apiKey);
      fd.append('timestamp', String(sig.timestamp));
      fd.append('signature', sig.signature);
      fd.append('folder', sig.folder);
      const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, {
        method: 'POST',
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error?.message || 'Tải ảnh lên thất bại');
      onChange?.({ url: json.secure_url, publicId: json.public_id });
      onSuccess?.(json);
    } catch (e) {
      message.error((e as Error).message);
      onError?.(e as Error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Space direction="vertical">
      {value && <Image src={value.url} width={160} />}
      <Space>
        <Upload accept="image/*" showUploadList={false} customRequest={customRequest}>
          <Button loading={uploading}>{value ? 'Đổi ảnh' : 'Tải ảnh lên'}</Button>
        </Upload>
        {value && <Button danger onClick={() => onChange?.(null)}>Gỡ ảnh</Button>}
      </Space>
    </Space>
  );
}
