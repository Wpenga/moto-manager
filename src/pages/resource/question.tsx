'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, Table, Button, Space, Tag, Input, Select, Modal, Form, message, Upload, Drawer, Popconfirm } from 'antd';
import { PlusOutlined, SearchOutlined, ExportOutlined, ImportOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { TableComponent } from '@/components/common/TableComponent';
import { FormComponent } from '@/components/common/FormComponent';
import { getQuestionList, addQuestion, editQuestion, deleteQuestion, batchUpdateQuestionStatus, importQuestion, exportQuestion } from '@/api/resourceApi';
import { downloadFile } from '@/utils/export';
import { formatTime } from '@/utils/format';
import { QuestionItem, QuestionFormData, QuestionListParams, QUESTION_TYPE_MAP, SUBJECT_TYPE_MAP, DIFFICULTY_MAP } from '@/types';
import dayjs from 'dayjs';

const { Search } = Input;
const { TextArea } = Input;

const QuestionPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<QuestionItem[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<Partial<QuestionListParams>>({});
  const [modalVisible, setModalVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<QuestionItem | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getQuestionList({
        pageNum: current,
        pageSize,
        ...filters,
      });
      setData(response.data.list);
      setTotal(response.data.total);
    } catch (error) {
      message.error('获取习题列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [current, pageSize, filters]);

  const handleTableChange = (pagination: any) => {
    setCurrent(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleSearch = (value: string) => {
    setFilters(prev => ({ ...prev, keyword: value }));
  };

  const handleFilterChange = (newFilters: Record<string, any>) => {
    const processedFilters: Partial<QuestionListParams> = {};
    Object.keys(newFilters).forEach(key => {
      if (newFilters[key] !== undefined && newFilters[key] !== '') {
        (processedFilters as any)[key] = newFilters[key];
      }
    });
    setFilters(processedFilters);
    setCurrent(1);
  };

  const handleAdd = () => {
    setEditingQuestion(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: QuestionItem) => {
    setEditingQuestion(record);
    form.setFieldsValue({
      ...record,
      options: record.options?.map((opt, idx) => ({ key: String.fromCharCode(65 + idx), value: opt.value })),
    });
    setModalVisible(true);
  };

  const handleView = (record: QuestionItem) => {
    setEditingQuestion(record);
    setDrawerVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteQuestion(id);
      message.success('删除成功');
      fetchData();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleBatchDelete = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要删除的习题');
      return;
    }
    try {
      await batchUpdateQuestionStatus(selectedRowKeys as number[], -1);
      message.success('批量删除成功');
      fetchData();
      setSelectedRowKeys([]);
    } catch (error) {
      message.error('批量删除失败');
    }
  };

  const handleBatchStatus = async (status: 0 | 1) => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要操作的习题');
      return;
    }
    try {
      await batchUpdateQuestionStatus(selectedRowKeys as number[], status);
      message.success(`批量${status === 1 ? '启用' : '禁用'}成功`);
      fetchData();
      setSelectedRowKeys([]);
    } catch (error) {
      message.error('操作失败');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      const formData: QuestionFormData = {
        ...values,
        options: values.options?.map((opt: any, idx: number) => ({
          key: String.fromCharCode(65 + idx),
          value: opt.value,
        })),
      };

      if (editingQuestion) {
        await editQuestion(editingQuestion.id, formData);
        message.success('修改成功');
      } else {
        await addQuestion(formData);
        message.success('添加成功');
      }
      setModalVisible(false);
      fetchData();
    } catch (error) {
      message.error('保存失败');
    }
  };

  const handleImport = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      await importQuestion(formData);
      message.success('导入成功');
      fetchData();
    } catch (error) {
      message.error('导入失败');
    }
    return false;
  };

  const handleExport = async () => {
    try {
      const response = await exportQuestion(filters);
      downloadFile(response as any, `习题列表_${dayjs().format('YYYYMMDD')}.xlsx`);
    } catch (error) {
      message.error('导出失败');
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 80,
    },
    {
      title: '题目',
      dataIndex: 'title',
      ellipsis: true,
      width: 300,
    },
    {
      title: '题型',
      dataIndex: 'questionType',
      width: 100,
      render: (type: number) => <Tag>{QUESTION_TYPE_MAP[type as keyof typeof QUESTION_TYPE_MAP]}</Tag>,
    },
    {
      title: '科目',
      dataIndex: 'subject',
      width: 100,
      render: (subject: number) => <Tag color="blue">{SUBJECT_TYPE_MAP[subject as keyof typeof SUBJECT_TYPE_MAP]}</Tag>,
    },
    {
      title: '难度',
      dataIndex: 'difficulty',
      width: 80,
      render: (difficulty: number) => {
        const config = { 1: 'green', 2: 'orange', 3: 'red' };
        return <Tag color={config[difficulty as keyof typeof config]}>{DIFFICULTY_MAP[difficulty as keyof typeof DIFFICULTY_MAP]}</Tag>;
      },
    },
    {
      title: '标签',
      dataIndex: 'tag',
      width: 120,
      render: (tag: string) => tag ? <Tag>{tag}</Tag> : '-',
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (status: number) => (
        <Tag color={status === 1 ? 'success' : 'error'}>
          {status === 1 ? '启用' : '禁用'}
        </Tag>
      ),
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
      render: (_: any, record: QuestionItem) => (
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
    { name: 'title', label: '题目内容', type: 'textarea' as const, required: true, rows: 3 },
    {
      name: 'questionType',
      label: '题型',
      type: 'select' as const,
      required: true,
      options: Object.entries(QUESTION_TYPE_MAP).map(([value, label]) => ({ value: Number(value), label })),
    },
    {
      name: 'subject',
      label: '考试科目',
      type: 'select' as const,
      required: true,
      options: Object.entries(SUBJECT_TYPE_MAP).map(([value, label]) => ({ value: Number(value), label })),
    },
    {
      name: 'difficulty',
      label: '难度等级',
      type: 'select' as const,
      required: true,
      options: Object.entries(DIFFICULTY_MAP).map(([value, label]) => ({ value: Number(value), label })),
    },
    { name: 'tag', label: '知识点标签', type: 'input' as const, placeholder: '如：交通标志' },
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
    { name: 'answer', label: '正确答案', type: 'input' as const, required: true, placeholder: '单选/判断：ABCD，多选：AB' },
    { name: 'analysis', label: '答案解析', type: 'textarea' as const, rows: 3 },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>习题管理</h2>
      </div>

      <Card bordered={false}>
        <div className="filter-form">
          <Space wrap>
            <Search placeholder="搜索题目" onSearch={handleSearch} style={{ width: 200 }} allowClear />
            <Select
              placeholder="题型"
              allowClear
              style={{ width: 100 }}
              onChange={(value) => handleFilterChange({ questionType: value })}
              options={Object.entries(QUESTION_TYPE_MAP).map(([value, label]) => ({ value: Number(value), label }))}
            />
            <Select
              placeholder="科目"
              allowClear
              style={{ width: 100 }}
              onChange={(value) => handleFilterChange({ subject: value })}
              options={Object.entries(SUBJECT_TYPE_MAP).map(([value, label]) => ({ value: Number(value), label }))}
            />
            <Select
              placeholder="难度"
              allowClear
              style={{ width: 80 }}
              onChange={(value) => handleFilterChange({ difficulty: value })}
              options={Object.entries(DIFFICULTY_MAP).map(([value, label]) => ({ value: Number(value), label }))}
            />
            <Button icon={<ImportOutlined />} onClick={() => document.querySelector<HTMLInputElement>('.import-input')?.click()}>
              导入
            </Button>
            <input type="file" accept=".xlsx,.xls" className="={{ display: 'import-input" stylenone' }} onChange={(e) => e.target.files?.[0] && handleImport(e.target.files[0])} />
            <Button icon={<ExportOutlined />} onClick={handleExport}>导出</Button>
          </Space>
        </div>

        <div style={{ marginBottom: 16 }}>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>添加习题</Button>
            <Button onClick={() => handleBatchStatus(1)} disabled={selectedRowKeys.length === 0}>批量启用</Button>
            <Button onClick={() => handleBatchStatus(0)} disabled={selectedRowKeys.length === 0}>批量禁用</Button>
            <Popconfirm title="确定删除选中的习题？" onConfirm={handleBatchDelete} disabled={selectedRowKeys.length === 0}>
              <Button danger disabled={selectedRowKeys.length === 0}>批量删除</Button>
            </Popconfirm>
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
          showSelection
          selectedRowKeys={selectedRowKeys}
          onSelectionChange={(keys) => setSelectedRowKeys(keys)}
        />
      </Card>

      <Modal
        title={editingQuestion ? '编辑习题' : '添加习题'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={700}
      >
        <FormComponent form={form} items={formItems} onFinish={handleSubmit} />
      </Modal>

      <Drawer
        title="习题详情"
        placement="right"
        width={600}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
      >
        {editingQuestion && (
          <div>
            <p><strong>题目：</strong>{editingQuestion.title}</p>
            <p><strong>题型：</strong>{QUESTION_TYPE_MAP[editingQuestion.questionType as keyof typeof QUESTION_TYPE_MAP]}</p>
            <p><strong>科目：</strong>{SUBJECT_TYPE_MAP[editingQuestion.subject as keyof typeof SUBJECT_TYPE_MAP]}</p>
            <p><strong>难度：</strong>{DIFFICULTY_MAP[editingQuestion.difficulty as keyof typeof DIFFICULTY_MAP]}</p>
            <p><strong>标签：</strong>{editingQuestion.tag || '-'}</p>
            <p><strong>正确答案：</strong>{editingQuestion.answer}</p>
            <p><strong>答案解析：</strong>{editingQuestion.analysis || '-'}</p>
            <p><strong>创建时间：</strong>{formatTime(editingQuestion.createTime)}</p>
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default QuestionPage;
