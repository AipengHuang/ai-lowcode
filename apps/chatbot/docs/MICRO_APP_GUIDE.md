# 子应用配置指南

## 概述

本指南介绍如何创建和配置微前端子应用，使其能够在当前 Next.js 主应用中运行。

## 子应用要求

### 1. 技术栈要求
- 支持任何前端框架：React、Vue、Angular、或原生 HTML/JS
- 需要支持 webpack 打包（推荐）
- 必须支持 UMD 模块格式

### 2. 端口配置
- 任务管理子应用：开发环境 `localhost:3001`
- 分析dashboard子应用：开发环境 `localhost:3002`

## React 子应用配置

### 1. 安装依赖
```bash
pnpm create react-app my-micro-app
cd my-micro-app
pnpm add react-app-rewired
```

### 2. 修改 public/index.html
```html
<!-- 避免与主应用 ID 冲突 -->
<div id="micro-app-root"></div>
```

### 3. 添加 src/public-path.js
```javascript
if (window.__POWERED_BY_QIANKUN__) {
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
```

### 4. 修改 src/index.js
```javascript
import './public-path';
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

function render(props) {
  const { container } = props;
  ReactDOM.render(
    <App />, 
    container ? container.querySelector('#micro-app-root') : document.querySelector('#micro-app-root')
  );
}

// 独立运行
if (!window.__POWERED_BY_QIANKUN__) {
  render({});
}

// 微前端生命周期
export async function bootstrap() {
  console.log('react app bootstraped');
}

export async function mount(props) {
  console.log('props from main framework', props);
  render(props);
}

export async function unmount(props) {
  const { container } = props;
  ReactDOM.unmountComponentAtNode(
    container ? container.querySelector('#micro-app-root') : document.querySelector('#micro-app-root')
  );
}
```

### 5. 添加 config-overrides.js（webpack 配置）
```javascript
const { name } = require('./package');

module.exports = {
  webpack: (config) => {
    config.output.library = `${name}-[name]`;
    config.output.libraryTarget = 'umd';
    config.output.chunkLoadingGlobal = `webpackJsonp_${name}`;
    config.output.globalObject = 'window';
    return config;
  },
  devServer: (configFunction) => {
    return (proxy, allowedHost) => {
      const config = configFunction(proxy, allowedHost);
      config.headers = {
        'Access-Control-Allow-Origin': '*',
      };
      return config;
    };
  },
};
```

### 6. 修改 package.json
```json
{
  "scripts": {
    "start": "react-app-rewired start",
    "build": "react-app-rewired build"
  }
}
```

## Vue 子应用配置

### 1. 创建项目
```bash
vue create my-vue-micro-app
cd my-vue-micro-app
```

### 2. 修改 public/index.html
```html
<div id="vue-app-root"></div>
```

### 3. 添加 src/public-path.js
```javascript
if (window.__POWERED_BY_QIANKUN__) {
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
```

### 4. 修改 src/main.js
```javascript
import './public-path';
import { createApp } from 'vue';
import App from './App.vue';

let instance = null;

function render(props = {}) {
  const { container } = props;
  instance = createApp(App);
  instance.mount(container ? container.querySelector('#vue-app-root') : '#vue-app-root');
}

if (!window.__POWERED_BY_QIANKUN__) {
  render();
}

export async function bootstrap() {
  console.log('vue app bootstraped');
}

export async function mount(props) {
  render(props);
}

export async function unmount() {
  instance.unmount();
  instance = null;
}
```

### 5. 添加 vue.config.js
```javascript
const { name } = require('./package');

module.exports = {
  devServer: {
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
  configureWebpack: {
    output: {
      library: `${name}-[name]`,
      libraryTarget: 'umd',
      chunkLoadingGlobal: `webpackJsonp_${name}`,
    },
  },
};
```

## 启动子应用

### 任务管理子应用（端口 3001）
```bash
cd task-management-app
PORT=3001 pnpm start
```

### 分析Dashboard子应用（端口 3002）  
```bash
cd analytics-dashboard-app
PORT=3002 pnpm start
```

## 测试集成

1. 启动主应用：`pnpm dev`
2. 启动子应用（按需）
3. 在主应用中打开任务看板
4. 点击"微应用视图"按钮测试集成

## 常见问题

### Q: 子应用加载失败？
A: 检查跨域配置，确保子应用已启动且端口正确

### Q: 样式冲突？
A: 子应用使用 CSS Modules 或增加作用域前缀

### Q: 路由冲突？
A: 子应用使用 hash 路由或设置正确的 basename

## 环境变量配置

在主应用 `.env.local` 中配置：
```
NEXT_PUBLIC_TASK_APP_URL=//localhost:3001
NEXT_PUBLIC_ANALYTICS_APP_URL=//localhost:3002
```

生产环境在 `.env.production` 中配置实际域名。
