'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Tag, Input, Select, Modal, Form, message, Drawer, Popconfirm, Rate } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { TableComponent } from '@/components/common/TableComponent';
import { FormComponent } from '@/components/common/FormComponent';
import { getDrivingSchoolList, addDrivingSchool, editDrivingSchool, deleteDrivingSchool, getCityList } from '@/api/resourceApi';
import { formatTime, formatMoney } from '@/utils/format';
import { DrivingSchoolItem, DrivingSchoolFormData, DrivingSchoolListParams } from '@/types';

const { Search } = Input;

const DrivingSchoolPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<DrivingSchoolItem[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<Partial<DrivingSchoolListParams>>({});
  const [modalVisible, setModalVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingSchool, setEditingSchool] = useState<DrivingSchoolItem | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getDrivingSchoolList({
        pageNum: current,
        pageSize,
        ...filters,
      });
      setData(response.data.list);
      setTotal(response.data.total);
    } catch (error) {
      message.error('获取驾校列表失败');
    } finally {
      setLoading(false);
    }
  };

  const fetchCities = async () => {
    try {
      const response = await getCityList();
      setCities(response.data || []);
    } catch (error) {
      console.error('获取城市列表失败');
    }
  };

  useEffect(() => {
    fetchData();
    fetchCities();
  }, [current, pageSize, filters]);

  const handleTableChange = (pagination: any) => {
    setCurrent(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleSearch = (value: string) => {
    setFilters(prev => ({ ...prev, keyword: value }));
  };

  const handleFilterChange = (newFilters: Record<string, any>) => {
    const processedFilters: Partial<DrivingSchoolListParams> = {};
    Object.keys(newFilters).forEach(key => {
      if (newFilters[key] !== undefined && newFilters[key] !== '') {
        (processedFilters as any)[key] = newFilters[key];
      }
    });
    setFilters(processedFilters);
    setCurrent(1);
  };

  const handleAdd = () => {
    setEditingSchool(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: DrivingSchoolItem) => {
    setEditingSchool(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const handleView = (record: DrivingSchoolItem) => {
    setEditingSchool(record);
    setDrawerVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteDrivingSchool(id);
      message.success('删除成功');
      fetchData();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      const formData: DrivingSchoolFormData = {
        ...values,
        price: values.price || undefined,
        rating: values.rating || 0,
      };

      if (editingSchool) {
        await editDrivingSchool(editingSchool.id, formData);
        message.success('修改成功');
      } else {
        await addDrivingSchool(formData);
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
      title: '驾校名称',
      dataIndex: 'name',
      ellipsis: true,
      width: 200,
    },
    {
      title: '城市',
      dataIndex: 'city',
      width: 100,
    },
    {
      title: '区域',
      dataIndex: 'district',
      width: 100,
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      width: 120,
    },
    {
      title: '收费标准',
      dataIndex: 'price',
      width: 100,
      render: (price: number) => price ? formatMoney(price) : '-',
    },
    {
      title: '口碑评分',
      dataIndex: 'rating',
      width: 150,
      render: (rating: number) => <Rate disabled value={rating} allowHalf />,
    },
    {
      title: '推荐',
      dataIndex: 'isRecommend',
      width: 80,
      render: (isRecommend: number) => <Tag color={isRecommend === 1 ? 'gold' : 'default'}>{isRecommend === 1 ? '推荐' : '-'}</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (status: number) => <Tag color={status === 1 ? 'success' : 'error'}>{status === 1 ? '启用' : '禁用'}</Tag>,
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
      render: (_: any, record: DrivingSchoolItem) => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => handleView(record)}>查看</Button>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Popconfirm title="确定删除？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const formItems = [
    { name: 'name', label: '驾校名称', type: 'input' as const, required: true },
    {
      name: 'city',
      label: '城市',
      type: 'select' as const,
      required: true,
      options: cities.map(city => ({ value: city, label: city })),
    },
    { name: 'district', label: '区域', type: 'input' as const, required: true },
    { name: 'address', label: '详细地址', type: 'input' as const, required: true },
    { name: 'phone', label: '联系电话', type: 'input' as const, required: true },
    { name: 'price', label: '收费标准', type: 'inputNumber' as const, min: 0, placeholder: '元' },
    { name: 'coachInfo', label: '教练团队', type: 'textarea' as const, rows: 3 },
    { name: 'rating', label: '口碑评分', type: 'inputNumber' as const, min: 0, max: 5, step: 0.5 },
    {
      name: 'isRecommend',
      label: '是否推荐',
      type: 'select' as const,
      required: true,
      options: [
        { value: 1, label: '推荐' },
        { value: 0, label: '普通' },
      ],
    },
    {
      name: 'status',
      label: '状态',
      type: 'select' as const,
      required: true,
      options: [
        { value: 1, label: '启用' },
        { value: 0, label: '禁用' },
      ],
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>驾校管理</h2>
      </div>

      <Card bordered={false}>
        <div className="filter-form">
          <Space wrap>
            <Search placeholder="搜索驾校名称" onSearch={handleSearch} style={{ width: 200 }} allowClear />
            <Select
              placeholder="城市"
              allowClear
              style={{ width: 120 }}
              onChange={(value) => handleFilterChange({ city: value })}
              options={cities.map(city => ({ value: city, label: city }))}
            />
            <Select
              placeholder="推荐状态"
              allowClear
              style={{ width: 100 }}
              onChange={(value) => handleFilterChange({ isRecommend: value })}
              options={[
                { value: 1, label: '推荐' },
                { value: 0, label: '普通' },
              ]}
            />
          </Space>
        </div>

        <div style={{ marginBottom: 16 }}>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>添加驾校</Button>
          </Space>
        </div>

        <TableComponent
          loading={loading}
          dataSource={data}
          columns={columns}
          pageSize={pageSize}
          total={total}
          current={current}
          onPageChange={handleTableChange}
          rowKey="id"
          scroll={{ x: 1600 }}
          showSelection
          selectedRowKeys={selectedRowKeys}
          onSelectionChange={(keys) => setSelectedRowKeys(keys)}
        />
      </Card>

      <Modal
        title={editingSchool ? '编辑驾校' : '添加驾校'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={600}
      >
        <FormComponent form={form} items={formItems} onFinish={handleSubmit} />
      </Modal>

      <Drawer
        title="驾校详情"
        placement="right"
        width={600}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
      >
        {editingSchool && (
          <div>
            <p><strong>名称：</strong>{editingSchool.name}</p>
            <p><strong>地址：</strong>{editingSchool.city}{editingSchool.district}{editingSchool.address}</p>
            <p><strong>电话：</strong>{editingSchool.phone}</p>
            <p><strong>收费标准：</strong>{editingSchool.price ? formatMoney(editingSchool.price) : '暂无'}</p>
            <p><strong>口碑评分：</strong><Rate disabled value={editingSchool.rating || 0} allowHalf /></p>
            <p><strong>教练团队：</strong>{editingSchool.coachInfo || '-'}</p>
            <p><strong>推荐：</strong>{editingSchool.isRecommend === 1 ? <Tag color="gold">推荐驾校</Tag> : '普通'}</p>
            <p><strong>状态：</strong>{editingSchool.status === 1 ? '启用' : '禁用'}</p>
            <p><strong>创建时间：</strong>{formatTime(editingSchool.createTime)}</p>
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default DrivingSchoolPage;
