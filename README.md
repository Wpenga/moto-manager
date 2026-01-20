# 摩托车考试管理系统 - 前端

基于 React + Next.js + TypeScript 构建的 B/S 架构后台管理系统。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **UI 库**: Ant Design 5.x
- **语言**: TypeScript 5.x
- **状态管理**: Zustand
- **图表**: ECharts
- **HTTP 客户端**: Axios
- **日期处理**: Day.js

## 项目结构

```
src/
├── api/                    # API 接口层
│   ├── index.ts           # 请求拦截封装
│   ├── authApi.ts         # 权限相关接口
│   ├── userApi.ts         # 用户管理接口
│   ├── resourceApi.ts     # 资源管理接口
│   ├── vipApi.ts          # VIP管理接口
│   └── dashboardApi.ts    # 数据面板接口
├── components/            # 组件层
│   ├── layout/            # 布局组件
│   │   ├── MainLayout.tsx
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   ├── common/            # 公共组件
│   │   ├── TableComponent.tsx
│   │   ├── FormComponent.tsx
│   │   ├── UploadComponent.tsx
│   │   └── ChartComponent.tsx
│   └── business/          # 业务组件
├── hooks/                 # 自定义 Hooks
│   ├── useAuth.ts
│   ├── useRequest.ts
│   └── useTable.ts
├── pages/                 # 页面组件
│   ├── _app.tsx
│   ├── _document.tsx
│   ├── login.tsx
│   ├── dashboard/
│   ├── user/
│   ├── resource/
│   ├── vip/
│   └── system/
├── store/                 # 状态管理
├── styles/                # 全局样式
├── types/                 # TypeScript 类型定义
└── utils/                 # 工具函数
```

## 功能模块

1. **系统权限管理**
   - 登录/登出
   - 管理员账户管理
   - 角色权限配置
   - 操作日志

2. **学习资源管理**
   - 习题管理（单选/多选/判断/简答）
   - 视频资源管理
   - 驾校资源管理

3. **VIP会员管理**
   - VIP套餐配置
   - 订单管理

4. **用户管理**
   - 用户列表
   - 用户详情（学习行为）

5. **数据可视化面板**
   - 核心数据概览
   - 用户流量趋势
   - 销售趋势
   - 学习时长分布

## 安装与运行

```bash
# 安装依赖
npm install

# 开发环境运行
npm run dev

# 生产环境构建
npm run build

# 生产环境运行
npm start
```

## 环境配置

创建 `.env.development` 文件：

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
```

创建 `.env.production` 文件：

```env
NEXT_PUBLIC_API_BASE_URL=https://api.example.com/api
```

## 主要功能特性

- 响应式布局，适配不同分辨率
- 权限路由控制
- 请求/响应拦截
- Token 自动续期
- 数据可视化图表
- Excel 导入导出
- 文件上传

## License

MIT
