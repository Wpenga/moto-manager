import dayjs, { Dayjs } from 'dayjs';

export const formatTime = (time: string | number | Date, format: string = 'YYYY-MM-DD HH:mm:ss'): string => {
  return dayjs(time).format(format);
};

export const formatDate = (time: string | number | Date): string => {
  return dayjs(time).format('YYYY-MM-DD');
};

export const formatDateTime = (time: string | number | Date): string => {
  return dayjs(time).format('YYYY-MM-DD HH:mm:ss');
};

export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes}分钟`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours}小时`;
  }
  return `${hours}小时${remainingMinutes}分钟`;
};

export const formatStudyTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return `${hours}小时${minutes}分钟`;
  }
  return `${minutes}分钟`;
};

export const formatMoney = (amount: number): string => {
  return `¥${amount.toFixed(2)}`;
};

export const formatPercent = (value: number, decimals: number = 2): string => {
  return `${(value * 100).toFixed(decimals)}%`;
};

export const getTimeRange = (type: string): { startTime: string; endTime: string } => {
  const now = dayjs();
  let startTime: Dayjs;
  let endTime: Dayjs = now;

  switch (type) {
    case 'today':
      startTime = now.startOf('day');
      break;
    case 'yesterday':
      startTime = now.subtract(1, 'day').startOf('day');
      endTime = now.subtract(1, 'day').endOf('day');
      break;
    case 'last7days':
      startTime = now.subtract(6, 'day').startOf('day');
      break;
    case 'last30days':
      startTime = now.subtract(29, 'day').startOf('day');
      break;
    default:
      startTime = now.startOf('day');
  }

  return {
    startTime: startTime.format('YYYY-MM-DD HH:mm:ss'),
    endTime: endTime.format('YYYY-MM-DD HH:mm:ss'),
  };
};

export const formatPhone = (phone: string): string => {
  if (!phone || phone.length < 7) return phone;
  return `${phone.substring(0, 3)}****${phone.substring(phone.length - 4)}`;
};
