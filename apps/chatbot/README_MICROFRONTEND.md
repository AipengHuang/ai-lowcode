# 微前端集成说明

## 功能概述

本项目已集成 qiankun 微前端框架，支持在任务看板中嵌入和切换微应用视图。

## 主要特性

- ✅ **无缝集成**: 在现有任务看板中添加微应用视图
- ✅ **双模式切换**: 支持原生视图和微应用视图切换  
- ✅ **SSR 兼容**: 处理 Next.js 服务端渲染兼容性
- ✅ **错误处理**: 微应用加载失败时自动降级到原生视图
- ✅ **加载状态**: 优雅的加载动画和错误提示

## 使用方式

### 1. 在任务看板中使用
- 创建任务看板后，点击"微应用视图"按钮
- 系统会加载配置的任务管理微应用
- 可随时切换回原生视图

### 2. 在预览模式中使用  
- 任务看板预览界面也支持微应用模式
- 小型切换按钮允许快速预览微应用效果

## 配置文件

### 微应用配置 (`lib/microfrontend/apps.ts`)
```typescript
export const microApps: MicroAppConfig[] = [
  {
    name: 'task-management',
    entry: '//localhost:3001',  // 开发环境
    container: '#task-app-container',
    activeRule: '/task-app',
    description: '任务管理子应用',
    icon: '📋',
    enabled: true,
  },
];
```

## 开发子应用

详细的子应用开发指南请查看：[子应用配置指南](./docs/MICRO_APP_GUIDE.md)

### 快速开始
1. 按照指南创建 React/Vue 子应用
2. 配置端口为 3001 (任务管理) 或 3002 (分析dashboard)
3. 启动子应用：`PORT=3001 pnpm start`
4. 在主应用中测试集成效果

## 技术实现

### 核心组件
- `QiankunProvider`: 全局微前端状态管理
- `MicroAppContainer`: 微应用容器组件
- `ClientOnly`: SSR 兼容性处理

### 集成点
- `TaskBoardFull`: 全屏任务看板微应用集成
- `TaskBoardPreview`: 预览模式微应用集成
- `TaskBoard`: 工具调用结果微应用选项

## 注意事项

- 微应用必须支持跨域访问
- 推荐使用 CSS Modules 避免样式冲突
- 生产环境需要配置正确的微应用域名
- 微应用加载失败会自动降级到原生模式

## 扩展性

可以通过修改 `apps.ts` 配置文件轻松添加更多微应用：
- 分析dashboard
- 用户管理系统  
- 报表系统
- 等等...

每个微应用都可以独立开发、部署和维护。
