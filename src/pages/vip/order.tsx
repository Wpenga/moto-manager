'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Tag, Select, DatePicker, message } from 'antd';
import { ExportOutlined } from '@ant-design/icons';
import { TableComponent } from '@/components/common/TableComponent';
import { getVipOrderList, exportVipOrder } from '@/api/vipApi';
import { downloadFile } from '@/utils/export';
import { formatTime, formatMoney, formatPhone } from '@/utils/format';
import { VipOrderItem, VipOrderListParams, ORDER_STATUS_MAP } from '@/types';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

const VipOrderPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<VipOrderItem[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<Partial<VipOrderListParams>>({});

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getVipOrderList({
        pageNum: current,
        pageSize,
        ...filters,
      });
      setData(response.data.list);
      setTotal(response.data.total);
    } catch (error) {
      message.error('获取订单列表失败');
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

  const handleFilterChange = (newFilters: Record<string, any>) => {
    const processedFilters: Partial<VipOrderListParams> = {};
    Object.keys(newFilters).forEach(key => {
      if (newFilters[key] !== undefined && newFilters[key] !== '') {
        (processedFilters as any)[key] = newFilters[key];
      }
    });
    setFilters(processedFilters);
    setCurrent(1);
  };

  const handleExport = async () => {
    try {
      const response = await exportVipOrder({ pageNum: 1, pageSize: 1000, ...filters });
      downloadFile(response as any, `VIP订单_${dayjs().format('YYYYMMDD')}.xlsx`);
    } catch (error) {
      message.error('导出失败');
    }
  };

  const columns = [
    {
      title: '订单ID',
      dataIndex: 'id',
      width: 80,
    },
    {
      title: '订单号',
      dataIndex: 'orderNo',
      width: 200,
    },
    {
      title: '用户ID',
      dataIndex: 'userId',
      width: 100,
    },
    {
      title: '用户手机',
      dataIndex: 'userPhone',
      width: 120,
      render: (phone: string) => formatPhone(phone),
    },
    {
      title: '套餐名称',
      dataIndex: 'packageName',
      width: 150,
    },
    {
      title: '支付金额',
      dataIndex: 'payAmount',
      width: 100,
      render: (amount: number) => <span style={{ color: '#ff4d4f', fontWeight: 500 }}>{formatMoney(amount)}</span>,
    },
    {
      title: '订单状态',
      dataIndex: 'orderStatus',
      width: 100,
      render: (status: number) => {
        const config: Record<number, { color: string; text: string }> = {
          0: { color: 'default', text: '待支付' },
          1: { color: 'success', text: '已支付' },
          2: { color: 'warning', text: '已过期' },
        };
        return <Tag color={config[status]?.color}>{config[status]?.text}</Tag>;
      },
    },
    {
      title: '支付时间',
      dataIndex: 'payTime',
      width: 180,
      render: (time: string) => time ? formatTime(time) : '-',
    },
    {
      title: '到期时间',
      dataIndex: 'expireTime',
      width: 180,
      render: (time: string) => time ? formatTime(time) : '-',
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 180,
      render: (time: string) => formatTime(time),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>订单管理</h2>
      </div>

      <Card bordered={false}>
        <div className="filter-form">
          <Space wrap>
            <Select
              placeholder="订单状态"
              allowClear
              style={{ width: 120 }}
              onChange={(value) => handleFilterChange({ orderStatus: value })}
              options={Object.entries(ORDER_STATUS_MAP).map(([value, label]) => ({ value: Number(value), label }))}
            />
            <RangePicker
              onChange={(dates) => {
                if (dates) {
                  handleFilterChange({
                    startTime: dates[0]?.format('YYYY-MM-DD HH:mm:ss'),
                    endTime: dates[1]?.format('YYYY-MM-DD HH:mm:ss'),
                  });
                } else {
                  handleFilterChange({ startTime: undefined, endTime: undefined });
                }
              }}
            />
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
          scroll={{ x: 1400 }}
        />
      </Card>
    </div>
  );
};

export default VipOrderPage;
