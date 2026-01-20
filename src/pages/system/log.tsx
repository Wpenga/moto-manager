'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Input, DatePicker, message } from 'antd';
import { ExportOutlined, SearchOutlined } from '@ant-design/icons';
import { TableComponent } from '@/components/common/TableComponent';
import { getOperationLogList, exportOperationLog } from '@/api/authApi';
import { downloadFile } from '@/utils/export';
import { formatTime } from '@/utils/format';
import { OperationLog } from '@/types';
import dayjs from 'dayjs';

const { Search } = Input;
const { RangePicker } = DatePicker;

const LogPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<OperationLog[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<{ keyword?: string; startTime?: string; endTime?: string }>({});

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getOperationLogList({
        pageNum: current,
        pageSize,
        ...filters,
      });
      setData(response.data.list);
      setTotal(response.data.total);
    } catch (error) {
      message.error('获取日志列表失败');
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

  const handleDateChange = (dates: any) => {
    if (dates) {
      setFilters(prev => ({
        ...prev,
        startTime: dates[0]?.format('YYYY-MM-DD HH:mm:ss'),
        endTime: dates[1]?.format('YYYY-MM-DD HH:mm:ss'),
      }));
    } else {
      setFilters(prev => ({ ...prev, startTime: undefined, endTime: undefined }));
    }
  };

  const handleExport = async () => {
    try {
      const response = await exportOperationLog(filters);
      downloadFile(response as any, `操作日志_${dayjs().format('YYYYMMDD')}.xlsx`);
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
      title: '操作人',
      dataIndex: 'adminName',
      width: 120,
    },
    {
      title: '操作模块',
      dataIndex: 'module',
      width: 120,
      render: (module: string) => <span style={{ color: '#1890ff' }}>{module}</span>,
    },
    {
      title: '操作内容',
      dataIndex: 'operation',
      ellipsis: true,
    },
    {
      title: 'IP地址',
      dataIndex: 'ipAddr',
      width: 140,
    },
    {
      title: '操作时间',
      dataIndex: 'createTime',
      width: 180,
      render: (time: string) => formatTime(time),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>操作日志</h2>
      </div>

      <Card bordered={false}>
        <div className="filter-form">
          <Space wrap>
            <Search placeholder="搜索操作人" onSearch={handleSearch} style={{ width: 200 }} allowClear />
            <RangePicker onChange={handleDateChange} showTime />
            <Button icon={<ExportOutlined />} onClick={handleExport}>导出</Button>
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
          scroll={{ x: 1000 }}
        />
      </Card>
    </div>
  );
};

export default LogPage;
