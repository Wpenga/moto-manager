'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, message, Popconfirm, InputNumber, Switch } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { TableComponent } from '@/components/common/TableComponent';
import { FormComponent } from '@/components/common/FormComponent';
import { getVipPackageList, addVipPackage, editVipPackage, deleteVipPackage, batchUpdateVipPackageStatus } from '@/api/vipApi';
import { formatTime, formatMoney } from '@/utils/format';
import { VipPackageItem, VipPackageFormData, VIP_RIGHTS_OPTIONS } from '@/types';

const VipPackagePage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<VipPackageItem[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingPackage, setEditingPackage] = useState<VipPackageItem | null>(null);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getVipPackageList();
      setData(response.data || []);
    } catch (error) {
      message.error('获取套餐列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = () => {
    setEditingPackage(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: VipPackageItem) => {
    setEditingPackage(record);
    form.setFieldsValue({
      ...record,
      rights: record.rights.map(r => r.key),
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteVipPackage(id);
      message.success('删除成功');
      fetchData();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleStatusChange = async (id: number, status: 0 | 1) => {
    try {
      await batchUpdateVipPackageStatus([id], status);
      message.success(status === 1 ? '已上架' : '已下架');
      fetchData();
    } catch (error) {
      message.error('操作失败');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      const rights = VIP_RIGHTS_OPTIONS.filter(opt => values.rights?.includes(opt.key));
      const formData: VipPackageFormData = {
        ...values,
        price: Number(values.price),
        discountPrice: values.discountPrice ? Number(values.discountPrice) : undefined,
        validDays: Number(values.validDays),
        sort: Number(values.sort) || 0,
        rights,
      };

      if (editingPackage) {
        await editVipPackage(editingPackage.id, formData);
        message.success('修改成功');
      } else {
        await addVipPackage(formData);
        message.success('添加成功');
      }
      setModalVisible(false);
      fetchData();
    } catch (error) {
      message.error('保存失败');
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 80,
    },
    {
      title: '套餐名称',
      dataIndex: 'packageName',
      width: 150,
    },
    {
      title: '原价',
      dataIndex: 'price',
      width: 100,
      render: (price: number) => formatMoney(price),
    },
    {
      title: '优惠价',
      dataIndex: 'discountPrice',
      width: 100,
      render: (price: number) => price ? <span style={{ color: '#ff4d4f' }}>{formatMoney(price)}</span> : '-',
    },
    {
      title: '有效期',
      dataIndex: 'validDays',
      width: 100,
      render: (days: number) => `${days}天`,
    },
    {
      title: '权益',
      dataIndex: 'rights',
      width: 200,
      render: (rights: any[]) => (
        <Space wrap>
          {rights?.map(r => (
            <Tag key={r.key} color="blue">{r.label}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (status: number) => <Tag color={status === 1 ? 'success' : 'error'}>{status === 1 ? '上架' : '下架'}</Tag>,
    },
    {
      title: '排序',
      dataIndex: 'sort',
      width: 80,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 180,
      render: (time: string) => formatTime(time),
    },
    {
      title: '操作',
      width: 180,
      fixed: 'right',
      render: (_: any, record: VipPackageItem) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Switch
            size="small"
            checked={record.status === 1}
            onChange={(checked) => handleStatusChange(record.id, checked ? 1 : 0)}
          />
          <Popconfirm title="确定删除？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const formItems = [
    { name: 'packageName', label: '套餐名称', type: 'input' as const, required: true, placeholder: '如：月卡、季卡、年卡' },
    { name: 'price', label: '原价(元)', type: 'inputNumber' as const, required: true, min: 0, step: 0.01 },
    { name: 'discountPrice', label: '优惠价(元)', type: 'inputNumber' as const, min: 0, step: 0.01, placeholder: '不填则无优惠' },
    { name: 'validDays', label: '有效期(天)', type: 'inputNumber' as const, required: true, min: 1 },
    {
      name: 'rights',
      label: '包含权益',
      type: 'checkbox' as const,
      required: true,
      options: VIP_RIGHTS_OPTIONS,
    },
    {
      name: 'status',
      label: '状态',
      type: 'select' as const,
      required: true,
      options: [
        { value: 1, label: '上架' },
        { value: 0, label: '下架' },
      ],
    },
    { name: 'sort', label: '排序', type: 'inputNumber' as const, min: 0 },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>VIP套餐配置</h2>
      </div>

      <Card bordered={false}>
        <div style={{ marginBottom: 16 }}>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>添加套餐</Button>
          </Space>
        </div>

        <TableComponent
          loading={loading}
          dataSource={data}
          columns={columns}
          pageSize={10}
          total={data.length}
          rowKey="id"
          scroll={{ x: 1400 }}
        />
      </Card>

      <Modal
        title={editingPackage ? '编辑套餐' : '添加套餐'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={600}
      >
        <FormComponent form={form} items={formItems} onFinish={handleSubmit} />
      </Modal>
    </div>
  );
};

export default VipPackagePage;
