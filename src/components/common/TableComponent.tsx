'use client';

import React from 'react';
import { Table, TableProps, Button, Space, Tag } from 'antd';
import { PlusOutlined, ExportOutlined, ReloadOutlined } from '@ant-design/icons';
import { formatTime, formatPhone } from '@/utils/format';

interface TableComponentProps<T extends Record<string, any>> extends TableProps<T> {
  loading?: boolean;
  dataSource?: T[];
  columns: ColumnsType<T>;
  pageSize?: number;
  total?: number;
  current?: number;
  onPageChange?: (page: number, pageSize: number) => void;
  onRefresh?: () => void;
  onExport?: () => void;
  showIndex?: boolean;
  showSelection?: boolean;
  selectionType?: 'checkbox' | 'radio';
  onSelectionChange?: (selectedRowKeys: React.Key[], selectedRows: T[]) => void;
  rightActions?: React.ReactNode;
}

export const TableComponent = <T extends Record<string, any>>({
  loading = false,
  dataSource,
  columns,
  pageSize = 10,
  total,
  current,
  onPageChange,
  onRefresh,
  onExport,
  showIndex = false,
  showSelection = false,
  selectionType = 'checkbox',
  onSelectionChange,
  rightActions,
  rowKey = 'id',
  ...props
}: TableComponentProps<T>) => {
  const defaultColumns: ColumnsType<T> = showIndex
    ? [
        {
          title: '序号',
          width: 80,
          render: (_, __, index) => ((current || 1) - 1) * pageSize + index + 1,
        },
        ...columns,
      ]
    : columns;

  const paginationConfig = total
    ? {
        total,
        current,
        pageSize,
        onChange: onPageChange,
        showSizeChanger: true,
        showTotal: (total: number) => `共 ${total} 条`,
      }
    : false;

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Space>
          {onRefresh && (
            <Button icon={<ReloadOutlined />} onClick={onRefresh}>
              刷新
            </Button>
          )}
          {onExport && (
            <Button icon={<ExportOutlined />} onClick={onExport}>
              导出
            </Button>
          )}
          {rightActions}
        </Space>
      </div>
      <Table<T>
        loading={loading}
        dataSource={dataSource}
        columns={defaultColumns}
        rowKey={rowKey}
        pagination={paginationConfig}
        rowSelection={
          showSelection
            ? {
                type: selectionType,
                onChange: (selectedRowKeys, selectedRows) => {
                  onSelectionChange?.(selectedRowKeys as React.Key[], selectedRows as T[]);
                },
              }
            : undefined
        }
        {...props}
      />
    </div>
  );
};

export default TableComponent;
