'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Tag, Input, Select, Modal, Form, message, Popconfirm, Switch } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined, RedoOutlined } from '@ant-design/icons';
import { TableComponent } from '@/components/common/TableComponent';
import { FormComponent } from '@/components/common/FormComponent';
import { getAdminList, addAdmin, editAdmin, deleteAdmin, resetPassword } from '@/api/authApi';
import { formatTime } from '@/utils/format';
import { AdminUser } from '@/types';

const { Search } = Input;

const AdminPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AdminUser[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [keyword, setKeyword] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<AdminUser | null>(null);
  const [resetPwdModalVisible, setResetPwdModalVisible] = useState(false);
  const [resetPwdAdminId, setResetPwdAdminId] = useState<number | null>(null);
  const [form] = Form.useForm();
  const [resetPwdForm] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getAdminList({ pageNum: current, pageSize, keyword });
      setData(response.data.list);
      setTotal(response.data.total);
    } catch (error) {
      message.error('获取管理员列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [current, pageSize, keyword]);

  const handleTableChange = (pagination: any) => {
    setCurrent(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleSearch = (value: string) => {
    setKeyword(value);
  };

  const handleAdd = () => {
    setEditingAdmin(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: AdminUser) => {
    setEditingAdmin(record);
    form.setFieldsValue({
      username: record.username,
      nickname: record.nickname,
      roleId: record.roleId,
      status: record.status,
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteAdmin(id);
      message.success('删除成功');
      fetchData();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleResetPassword = (id: number) => {
    setResetPwdAdminId(id);
    resetPwdForm.resetFields();
    setResetPwdModalVisible(true);
  };

  const handleResetPasswordSubmit = async (values: { newPassword: string }) => {
    if (!resetPwdAdminId) return;
    try {
      await resetPassword(resetPwdAdminId, values.newPassword);
      message.success('密码重置成功');
      setResetPwdModalVisible(false);
    } catch (error) {
      message.error('重置失败');
    }
  };

  const handleStatusChange = async (id: number, status: number) => {
    try {
      await editAdmin(id, { status });
      message.success(status === 1 ? '已启用' : '已禁用');
      fetchData();
    } catch (error) {
      message.error('操作失败');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      if (editingAdmin) {
        await editAdmin(editingAdmin.id, values);
        message.success('修改成功');
      } else {
        await addAdmin({ ...values, password: values.password });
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
      title: '用户名',
      dataIndex: 'username',
      width: 120,
    },
    {
      title: '昵称',
      dataIndex: 'nickname',
      width: 120,
    },
    {
      title: '角色',
      dataIndex: 'roleName',
      width: 120,
      render: (name: string) => <Tag color="blue">{name}</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (status: number) => <Tag color={status === 1 ? 'success' : 'error'}>{status === 1 ? '正常' : '禁用'}</Tag>,
    },
    {
      title: '最后登录',
      dataIndex: 'lastLoginTime',
      width: 180,
      render: (time: string) => time ? formatTime(time) : '-',
    },
    {
      title: 'IP',
      dataIndex: 'ipAddr',
      width: 140,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 180,
      render: (time: string) => formatTime(time),
    },
    {
      title: '操作',
      width: 200,
      fixed: 'right',
      render: (_: any, record: AdminUser) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Button type="link" size="small" icon={<RedoOutlined />} onClick={() => handleResetPassword(record.id)}>重置密码</Button>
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

  const formItems = editingAdmin
    ? [
        { name: 'username', label: '用户名', type: 'input' as const, disabled: true },
        { name: 'nickname', label: '昵称', type: 'input' as const },
        { name: 'roleId', label: '角色', type: 'select' as const, required: true, options: [] },
        {
          name: 'status',
          label: '状态',
          type: 'select' as const,
          required: true,
          options: [
            { value: 1, label: '正常' },
            { value: 0, label: '禁用' },
          ],
        },
      ]
    : [
        { name: 'username', label: '用户名', type: 'input' as const, required: true },
        { name: 'nickname', label: '昵称', type: 'input' as const },
        { name: 'password', label: '初始密码', type: 'input' as const, required: true, type: 'password' as const },
        { name: 'roleId', label: '角色', type: 'select' as const, required: true, options: [] },
        {
          name: 'status',
          label: '状态',
          type: 'select' as const,
          required: true,
          options: [
            { value: 1, label: '正常' },
            { value: 0, label: '禁用' },
          ],
        },
      ];

  return (
    <div>
      <div className="page-header">
        <h2>管理员账户</h2>
      </div>

      <Card bordered={false}>
        <div className="filter-form">
          <Space wrap>
            <Search placeholder="搜索用户名/昵称" onSearch={handleSearch} style={{ width: 200 }} allowClear />
          </Space>
        </div>

        <div style={{ marginBottom: 16 }}>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>添加管理员</Button>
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
          scroll={{ x: 1400 }}
        />
      </Card>

      <Modal
        title={editingAdmin ? '编辑管理员' : '添加管理员'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={500}
      >
        <FormComponent form={form} items={formItems} onFinish={handleSubmit} />
      </Modal>

      <Modal
        title="重置密码"
        open={resetPwdModalVisible}
        onCancel={() => setResetPwdModalVisible(false)}
        footer={null}
        width={400}
      >
        <FormComponent form={resetPwdForm} items={[
          { name: 'newPassword', label: '新密码', type: 'input' as const, type: 'password' as const, required: true, minLength: 6 },
        ]} onFinish={handleResetPasswordSubmit} submitText="确认重置" />
      </Modal>
    </div>
  );
};

export default AdminPage;
