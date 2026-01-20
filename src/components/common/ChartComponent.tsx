'use client';

import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Spin } from 'antd';

interface ChartComponentProps {
  option: any;
  style?: { height?: string | number; width?: string | number };
  loading?: boolean;
  theme?: 'light' | 'dark';
  onEvents?: Record<string, (params: any) => void>;
}

export const ChartComponent: React.FC<ChartComponentProps> = ({
  option,
  style = { height: 400, width: '100%' },
  loading = false,
  theme = 'light',
  onEvents,
}) => {
  return (
    <Spin spinning={loading}>
      <ReactECharts
        option={option}
        style={style}
        theme={theme}
        onEvents={onEvents}
        notMerge={true}
        lazyUpdate={true}
      />
    </Spin>
  );
};

export default ChartComponent;

export const createLineChartOption = (
  data: { xAxis: string[]; series: { name: string; data: number[] }[] },
  title?: string,
  yAxisName?: string
) => ({
  title: title ? { text: title, left: 'center' } : undefined,
  tooltip: { trigger: 'axis' },
  legend: { data: data.series.map(s => s.name), bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: data.xAxis,
  },
  yAxis: {
    type: 'value',
    name: yAxisName,
  },
  series: data.series.map(s => ({
    name: s.name,
    type: 'line',
    data: s.data,
    smooth: true,
    areaStyle: s.name === '销售额' || s.name === '访问量' ? {} : undefined,
  })),
});

export const createBarChartOption = (
  data: { xAxis: string[]; series: { name: string; data: number[]; color?: string }[] },
  title?: string,
  yAxisName?: string
) => ({
  title: title ? { text: title, left: 'center' } : undefined,
  tooltip: { trigger: 'axis' },
  legend: { data: data.series.map(s => s.name), bottom: 0 },
  grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  xAxis: {
    type: 'category',
    data: data.xAxis,
  },
  yAxis: {
    type: 'value',
    name: yAxisName,
  },
  series: data.series.map(s => ({
    name: s.name,
    type: 'bar',
    data: s.data,
    itemStyle: s.color ? { color: s.color } : undefined,
  })),
});

export const createPieChartOption = (
  data: { name: string; value: number }[],
  title?: string,
  radius: string[] = ['40%', '70%']
) => ({
  title: title ? { text: title, left: 'center' } : undefined,
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { bottom: 0, type: 'scroll' },
  series: [
    {
      type: 'pie',
      radius,
      avoidLabelOverlap: false,
      itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
      label: { show: false },
      emphasis: {
        label: { show: true, fontSize: 16, fontWeight: 'bold' },
      },
      data: data,
    },
  ],
});

export const createGaugeChartOption = (
  value: number,
  title?: string,
  min: number = 0,
  max: number = 100
) => ({
  series: [
    {
      type: 'gauge',
      startAngle: 180,
      endAngle: 0,
      min,
      max,
      splitNumber: 5,
      itemStyle: { color: '#1890ff' },
      progress: { show: true, width: 18 },
      pointer: { show: true, length: '60%', width: 4 },
      axisLine: { lineStyle: { width: 18 } },
      axisTick: { show: false },
      splitLine: { length: 15, lineStyle: { width: 2, color: '#999' } },
      axisLabel: { distance: 25, color: '#999', fontSize: 12 },
      anchor: { show: true, showAbove: true, size: 20, itemStyle: { borderWidth: 2 } },
      title: { show: true, offsetCenter: [0, '30%'], fontSize: 16 },
      detail: {
        valueAnimation: true,
        fontSize: 24,
        offsetCenter: [0, '0%'],
        formatter: '{value}%',
      },
      data: [{ value, name: title }],
    },
  ],
});
