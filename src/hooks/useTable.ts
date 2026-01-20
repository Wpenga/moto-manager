import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';

interface UseTableOptions<T> {
  pageSize?: number;
  onPageChange?: (page: number, pageSize: number) => void;
  onDataChange?: (data: T[]) => void;
}

export const useTable = <T extends Record<string, any>>(
  fetchFn: (params: any) => Promise<{ data: { list: T[]; total: number } }>,
  options: UseTableOptions<T> = {}
) => {
  const { pageSize = 10, onPageChange, onDataChange } = options;
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize,
    total: 0,
  });
  const [filters, setFilters] = useState<Record<string, any>>({});

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetchFn({
        pageNum: pagination.current,
        pageSize: pagination.pageSize,
        ...filters,
      });
      setData(response.data.list);
      setPagination(prev => ({ ...prev, total: response.data.total }));
      onDataChange?.(response.data.list);
    } catch (error) {
      message.error('获取数据失败');
    } finally {
      setLoading(false);
    }
  }, [fetchFn, pagination.current, pagination.pageSize, filters, onDataChange]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleTableChange = (paginationInfo: any) => {
    setPagination(prev => ({
      ...prev,
      current: paginationInfo.current,
      pageSize: paginationInfo.pageSize,
    }));
    onPageChange?.(paginationInfo.current, paginationInfo.pageSize);
  };

  const handleFilterChange = (newFilters: Record<string, any>) => {
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, current: 1 }));
  };

  const refresh = () => {
    fetchData();
  };

  return {
    data,
    loading,
    pagination,
    filters,
    refresh,
    handleTableChange,
    handleFilterChange,
  };
};

export const useSelect = <T>(
  fetchFn: () => Promise<{ data: T[] }>,
  defaultValue?: any
) => {
  const [options, setOptions] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchOptions = async () => {
      setLoading(true);
      try {
        const response = await fetchFn();
        setOptions(response.data);
      } catch (error) {
        console.error('获取选项失败', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOptions();
  }, [fetchFn]);

  return {
    options,
    loading,
  };
};
