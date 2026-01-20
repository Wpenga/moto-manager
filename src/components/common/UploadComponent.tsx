'use client';

import React, { useState, useCallback } from 'react';
import { Upload, message, Button, Progress, Space } from 'antd';
import { UploadOutlined, FileExcelOutlined, FileImageOutlined, FileOutlined, CloseOutlined } from '@ant-design/icons';

interface UploadComponentProps {
  accept?: string;
  maxSize?: number;
  maxCount?: number;
  uploadUrl?: string;
  fileType?: 'image' | 'video' | 'excel' | 'file' | 'all';
  value?: string[];
  onChange?: (urls: string[]) => void;
  disabled?: boolean;
}

const fileTypeConfig = {
  image: 'image/*',
  video: 'video/*',
  excel: '.xlsx,.xls',
  file: '.pdf,.doc,.docx,.txt',
  all: '*',
};

const getFileIcon = (fileType: string) => {
  if (fileType?.startsWith('image/')) return <FileImageOutlined style={{ fontSize: 40, color: '#52c41a' }} />;
  if (fileType?.includes('excel') || fileType?.includes('spreadsheet')) return <FileExcelOutlined style={{ fontSize: 40, color: '#1890ff' }} />;
  return <FileOutlined style={{ fontSize: 40, color: '#999' }} />;
};

export const UploadComponent: React.FC<UploadComponentProps> = ({
  accept,
  maxSize = 100,
  maxCount = 1,
  uploadUrl,
  fileType = 'all',
  value = [],
  onChange,
  disabled = false,
}) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleUpload = useCallback(async (file: File) => {
    const isLtMaxSize = file.size / 1024 / 1024 < maxSize;
    if (!isLtMaxSize) {
      message.error(`文件大小不能超过${maxSize}MB`);
      return false;
    }

    setUploading(true);
    setProgress(0);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(uploadUrl || `${process.env.NEXT_PUBLIC_API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.code === 200 || data.code === 0) {
        const url = data.data.url || data.url;
        const newValue = [...value, url].slice(0, maxCount);
        onChange?.(newValue);
        message.success('上传成功');
      } else {
        message.error(data.msg || '上传失败');
      }
    } catch (error) {
      message.error('上传失败');
    } finally {
      setUploading(false);
      setProgress(0);
    }

    return false;
  }, [maxSize, maxCount, uploadUrl, value, onChange]);

  const handleRemove = (index: number) => {
    const newValue = value.filter((_, i) => i !== index);
    onChange?.(newValue);
  };

  const defaultAccept = accept || fileTypeConfig[fileType];

  return (
    <div>
      <Upload
        accept={defaultAccept}
        showUploadList={false}
        beforeUpload={handleUpload}
        disabled={disabled || uploading || value.length >= maxCount}
      >
        <Button icon={<UploadOutlined />} loading={uploading} disabled={value.length >= maxCount}>
          上传文件
        </Button>
      </Upload>
      {uploading && (
        <div style={{ marginTop: 8 }}>
          <Progress percent={progress} size="small" status="active" />
        </div>
      )}
      {value.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <Space direction="vertical" style={{ width: '100%' }} size={8}>
            {value.map((url, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: 8,
                  border: '1px solid #d9d9d9',
                  borderRadius: 4,
                }}
              >
                {getFileIcon(url?.match(/\.(jpg|jpeg|png|gif|webp)$/i)?.[0] || '')}
                <span style={{ flex: 1, marginLeft: 8, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {url.split('/').pop()}
                </span>
                {!disabled && (
                  <Button
                    type="text"
                    danger
                    icon={<CloseOutlined />}
                    onClick={() => handleRemove(index)}
                  />
                )}
              </div>
            ))}
          </Space>
        </div>
      )}
    </div>
  );
};

export default UploadComponent;
