import { useState, useEffect, useCallback } from 'react';
import { request } from '@/api';

interface UseRequestOptions<T> {
  immediate?: boolean;
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
}

export const useRequest = <T>(
  url: string,
  options: UseRequestOptions<T> = {}
) => {
  const { immediate = true, onSuccess, onError } = options;
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async (params?: Record<string, any>) => {
    setLoading(true);
    setError(null);
    try {
      const response = await request<{ data: T }>({
        url,
        method: 'get',
        params,
      });
      const result = response.data;
      setData(result);
      onSuccess?.(result);
      return result;
    } catch (err) {
      setError(err as Error);
      onError?.(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [url, onSuccess, onError]);

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, [fetchData, immediate]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
};

export const usePost = <T, P = any>(
  url: string,
  options: Omit<UseRequestOptions<T>, 'immediate'> = {}
) => {
  const { onSuccess, onError } = options;
  const [loading, setLoading] = useState(false);

  const postData = async (data: P): Promise<T> => {
    setLoading(true);
    try {
      const response = await request<{ data: T }>({
        url,
        method: 'post',
        data,
      });
      onSuccess?.(response.data);
      return response.data;
    } catch (err) {
      onError?.(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    postData,
  };
};
