'use client';

import React, { useEffect, useState } from 'react';
import {
  Form,
  FormProps,
  Input,
  Select,
  InputNumber,
  DatePicker,
  Upload,
  Button,
  Space,
  Row,
  Col,
  Switch,
  Slider,
  Checkbox,
  Radio,
  Cascader,
  TreeSelect,
} from 'antd';
import { UploadOutlined, PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

interface FormItem {
  name: string;
  label: string;
  type: 'input' | 'textarea' | 'select' | 'inputNumber' | 'date' | 'dateRange' | 'upload' | 'switch' | 'checkbox' | 'radio' | 'cascader' | 'treeSelect' | 'custom';
  placeholder?: string;
  options?: { label: string; value: any }[];
  required?: boolean;
  disabled?: boolean;
  width?: number | string;
  max?: number;
  min?: number;
  step?: number;
  maxLength?: number;
  rows?: number;
  accept?: string;
  listType?: 'text' | 'picture-card' | 'picture';
  maxCount?: number;
  onChange?: (value: any, form: any) => void;
  colSpan?: number;
  dependencies?: string[];
  render?: (form: any) => React.ReactNode;
}

interface FormComponentProps {
  form: any;
  items: FormItem[];
  layout?: 'horizontal' | 'vertical' | 'inline';
  labelCol?: { span?: number; offset?: number };
  wrapperCol?: { span?: number; offset?: number };
  onFinish?: (values: any) => void;
  onFinishFailed?: (errorInfo: any) => void;
  initialValues?: Record<string, any>;
  submitText?: string;
  resetText?: string;
  showSubmitButton?: boolean;
  showResetButton?: boolean;
  disabled?: boolean;
  style?: React.CSSProperties;
}

export const FormComponent: React.FC<FormComponentProps> = ({
  form,
  items,
  layout = 'horizontal',
  labelCol = { span: 5, offset: 0 },
  wrapperCol = { span: 16, offset: 0 },
  onFinish,
  onFinishFailed,
  initialValues,
  submitText = '提交',
  resetText = '重置',
  showSubmitButton = true,
  showResetButton = true,
  disabled = false,
  style,
}) => {
  const [fileList, setFileList] = useState<any[]>([]);

  const getFormItem = (item: FormItem) => {
    const { name, type, placeholder, options, required, disabled: itemDisabled, width, max, min, step, maxLength, rows, accept, listType = 'picture-card', maxCount = 1, render, colSpan = 24, dependencies } = item;

    const commonProps = {
      disabled: disabled || itemDisabled,
      style: { width },
    };

    const rules = required
      ? [{ required: true, message: `请${type === 'upload' ? '上传' : '输入'}${item.label}` }]
      : [];

    switch (type) {
      case 'input':
        return (
          <Input
            placeholder={placeholder || `请输入${item.label}`}
            maxLength={maxLength}
            {...commonProps}
          />
        );

      case 'textarea':
        return (
          <Input.TextArea
            placeholder={placeholder || `请输入${item.label}`}
            rows={rows || 4}
            maxLength={maxLength}
            showCount={maxLength ? { maxLength } : false}
            {...commonProps}
          />
        );

      case 'select':
        return (
          <Select
            placeholder={placeholder || `请选择${item.label}`}
            options={options}
            allowClear
            {...commonProps}
          />
        );

      case 'inputNumber':
        return (
          <InputNumber
            placeholder={placeholder || `请输入${item.label}`}
            min={min}
            max={max}
            step={step}
            style={{ width: '100%', ...commonProps.style }}
          />
        );

      case 'date':
        return (
          <DatePicker
            placeholder={placeholder || `请选择${item.label}`}
            style={{ width: '100%', ...commonProps.style }}
            format="YYYY-MM-DD"
          />
        );

      case 'dateRange':
        return (
          <DatePicker.RangePicker
            placeholder={['开始日期', '结束日期']}
            style={{ width: '100%' }}
            format="YYYY-MM-DD"
          />
        );

      case 'switch':
        return <Switch {...commonProps} />;

      case 'checkbox':
        return <Checkbox.Group options={options} {...commonProps} />;

      case 'radio':
        return <Radio.Group options={options} {...commonProps} />;

      case 'upload':
        return (
          <Upload
            accept={accept}
            listType={listType}
            fileList={fileList}
            onChange={({ fileList: newFileList }) => {
              setFileList(newFileList);
              form.setFieldsValue({ [name]: newFileList.map((f: any) => f.response?.url || f.url || f.name) });
            }}
            onRemove={() => {
              setFileList([]);
              form.setFieldsValue({ [name]: [] });
            }}
            beforeUpload={() => false}
            maxCount={maxCount}
          >
            {fileList.length >= maxCount ? null : (
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>上传</div>
              </div>
            )}
          </Upload>
        );

      case 'custom':
        return render ? render(form) : null;

      default:
        return null;
    }
  };

  return (
    <Form
      form={form}
      layout={layout}
      labelCol={layout === 'horizontal' ? labelCol : undefined}
      wrapperCol={layout === 'horizontal' ? wrapperCol : undefined}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      initialValues={initialValues}
      disabled={disabled}
      style={style}
    >
      <Row gutter={24}>
        {items.map((item, index) => (
          <Col span={item.colSpan || 24 / (Math.floor(24 / (item.colSpan || 8)) || 1)} key={index}>
            {item.type !== 'custom' && (
              <Form.Item
                name={item.name}
                label={item.label}
                rules={item.required ? [{ required: true, message: `请${item.type === 'upload' ? '上传' : '输入'}${item.label}` }] : []}
                dependencies={item.dependencies}
              >
                {getFormItem(item)}
              </Form.Item>
            )}
            {item.type === 'custom' && (
              <Form.Item name={item.name} label={item.label}>
                {getFormItem(item)}
              </Form.Item>
            )}
          </Col>
        ))}
      </Row>
      {(showSubmitButton || showResetButton) && (
        <Form.Item wrapperCol={{ offset: layout === 'horizontal' ? labelCol.span : 0, span: 24 }}>
          <Space>
            {showSubmitButton && (
              <Button type="primary" htmlType="submit">
                {submitText}
              </Button>
            )}
            {showResetButton && (
              <Button htmlType="button" onClick={() => form.resetFields()}>
                {resetText}
              </Button>
            )}
          </Space>
        </Form.Item>
      )}
    </Form>
  );
};

export default FormComponent;
