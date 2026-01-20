'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Checkbox, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { TableComponent } from '@/components/common/TableComponent';
import { FormComponent } from '@/components/common/FormComponent';
import { getRoleList, getRoleDetail, addRole, editRole, deleteRole } from '@/api/authApi';
import { formatTime } from '@/utils/format';
import { AdminRole, PERMISSIONS } from '@/types';

const RolePage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AdminRole[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRole, setEditingRole] = useState<AdminRole | null>(null);
  const [form] = Form.useForm();

  const allPermissions = Object.entries(PERMISSIONS).map(([key, value]) => ({
    label: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    value,
  }));

  const permissionGroups = [
    {
      title: '数据面板',
      permissions: ['dashboard:view'],
    },
    {
      title: '用户管理',
      permissions: ['user:list', 'user:detail', 'user:disable'],
    },
    {
      title: '习题管理',
      permissions: ['question:list', 'question:add', 'question:edit', 'question:delete', 'question:import'],
    },
    {
      title: '视频管理',
      permissions: ['video:list', 'video:add', 'video:edit', 'video:delete'],
    },
    {
      title: '驾校管理',
      permissions: ['drivingSchool:list', 'drivingSchool:add', 'drivingSchool:edit', 'drivingSchool:delete'],
    },
    {
      title: 'VIP管理',
      permissions: ['vipPackage:list', 'vipPackage:add', 'vipPackage:edit', 'vipPackage:delete', 'vipOrder:list', 'vipOrder:export'],
    },
    {
      title: '系统管理',
      permissions: ['admin:list', 'admin:add', 'admin:edit', 'admin:delete', 'admin:resetPassword', 'role:list', 'role:add', 'role:edit', 'role:delete', 'log:list', 'log:export'],
    },
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getRoleList();
      setData(response.data || []);
    } catch (error) {
      message.error('获取角色列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = () => {
    setEditingRole(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = async (record: AdminRole) => {
    setEditingRole(record);
    form.setFieldsValue({
      roleName: record.roleName,
      permissions: record.permissions,
      status: record.status,
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteRole(id);
      message.success('删除成功');
      fetchData();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      if (editingRole) {
        await editRole(editingRole.id, values);
        message.success('修改成功');
      } else {
        await addRole(values);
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
      title: '角色名称',
      dataIndex: 'roleName',
      width: 150,
    },
    {
      title: '权限数量',
      dataIndex: 'permissions',
      width: 100,
      render: (perms: string[]) => <Tag>{perms?.length || 0}个权限</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (status: number) => <Tag color={status === 1 ? 'success' : 'error'}>{status === 1 ? '正常' : '禁用'}</Tag>,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 180,
      render: (time: string) => formatTime(time),
    },
    {
      title: '操作',
      width: 150,
      fixed: 'right',
      render: (_: any, record: AdminRole) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Popconfirm title="确定删除？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const formItems = [
    { name: 'roleName', label: '角色名称', type: 'input' as const, required: true },
    {
      name: 'permissions',
      label: '权限配置',
      type: 'custom' as const,
      render: () => (
        <div>
          {permissionGroups.map(group => (
            <div key={group.title} style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 500, marginBottom: 8 }}>{group.title}</div>
              <Form.Item name="permissions" noStyle>
                <Checkbox.Group>
                  {allPermissions.filter(p => group.permissions.includes(p.value)).map(opt => (
                    <Checkbox key={opt.value} value={opt.value}>{opt.label}</Checkbox>
                  ))}
                </Checkbox.Group>
              </Form.Item>
            </div>
          ))}
        </div>
      ),
    },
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
        <h2>角色权限</h2>
      </div>

      <Card bordered={false}>
        <div style={{ marginBottom: 16 }}>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>添加角色</Button>
          </Space>
        </div>

        <TableComponent
          loading={loading}
          dataSource={data}
          columns={columns}
          pageSize={10}
          total={data.length}
          rowKey="id"
          scroll={{ x: 800 }}
        />
      </Card>

      <Modal
        title={editingRole ? '编辑角色' : '添加角色'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={700}
      >
        <FormComponent form={form} items={formItems} onFinish={handleSubmit} />
      </Modal>
    </div>
  );
};

export default RolePage;
