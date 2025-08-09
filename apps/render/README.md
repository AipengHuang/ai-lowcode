# Ada Lowcode 渲染器

基于 UmiJS 4 构建的独立 Lowcode Schema 渲染器项目。

## 功能特性

- 🚀 基于 UmiJS 4 单页应用架构
- 📱 支持响应式设计，使用 Tailwind CSS
- 🎨 集成 Ant Design (Fusion) 组件库
- 🔧 TypeScript 类型安全
- 📦 模块化架构设计
- 🌐 支持国际化和多语言切换
- 💾 LocalStorage 数据持久化

## 项目结构

```
src/
├── components/          # 组件目录
│   └── LowcodeRenderer.tsx  # 主渲染器组件
├── pages/              # 页面目录
│   ├── index.tsx       # 首页
│   ├── render.tsx      # 渲染页面
│   └── docs.tsx        # 文档页面
├── services/           # 服务层
│   └── schemaService.ts    # Schema 数据服务
├── types/              # 类型定义
│   └── index.ts        # 通用类型定义
├── utils/              # 工具函数
│   └── appHelper.ts    # 应用助手工具
└── global.css          # 全局样式
```

## 开始使用

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

### 构建生产版本

```bash
pnpm build
```

## 路由说明

- `/` - 首页，展示渲染器介绍
- `/render/:scenarioName?` - 渲染页面，支持场景名参数
- `/docs` - 文档页面

## 使用方法

### 基础使用

```tsx
import LowcodeRenderer from '@/components/LowcodeRenderer';

function App() {
  return (
    <LowcodeRenderer 
      scenarioName="myScenario"
      className="custom-renderer"
    />
  );
}
```

### 通过 URL 参数指定场景

访问 `http://localhost:8000/render/myScenario` 即可渲染指定场景的 Schema。

### 数据存储格式

渲染器从 localStorage 读取以下数据：

- `{scenarioName}:projectSchema` - 项目 Schema 数据
- `{scenarioName}:packages` - 组件包信息
- `{scenarioName}:previewLocale` - 预览语言设置

## 技术栈

- **框架**: UmiJS 4
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **组件库**: Ant Design (Fusion)
- **渲染器**: @alilc/lowcode-react-renderer
- **包管理**: pnpm

## API 参考

### LowcodeRenderer 组件属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| scenarioName | string | - | 场景名称，用于数据隔离 |
| className | string | 'lowcode-renderer' | 自定义样式类名 |

### SchemaService 类方法

- `getProjectSchemaFromLocalStorage()` - 获取项目 Schema
- `getPackagesFromLocalStorage()` - 获取组件包信息
- `getPreviewLocale()` - 获取预览语言
- `setPreviewLocale(locale)` - 设置预览语言
- `static getScenarioNameFromUrl()` - 从 URL 获取场景名

## 开发说明

本项目参考了 `demo-general/src/preview.tsx` 的实现，将其独立化并使用现代化的架构重构。

主要改进：
- 使用 TypeScript 提供完整的类型安全
- 模块化架构，便于维护和扩展
- 使用 Tailwind CSS 提供现代化的样式体验
- 完善的错误处理和加载状态
- 支持多场景数据隔离