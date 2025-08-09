# Ada Render 微前端配置指南

## 问题解决

当前错误：`You need to export lifecycle functions in test-micro-app entry`

这意味着您的 Ada Render 应用需要导出 qiankun 生命周期函数。

## 解决方案

### 1. 在 Ada Render 应用中添加 qiankun 生命周期支持

在您的 Ada Render 应用的入口文件（通常是 `src/main.js` 或 `src/index.js`）中添加：

```javascript
// src/main.js 或 src/index.js

// 现有的应用启动代码...
import { createApp } from 'vue' // 如果是Vue应用
// 或者 import React from 'react' // 如果是React应用

let instance = null;

// qiankun 生命周期函数
export async function bootstrap() {
  console.log('[ada-render] 应用启动');
}

export async function mount(props) {
  console.log('[ada-render] 应用挂载', props);
  
  // 获取挂载节点
  const { container } = props;
  const mountNode = container ? container.querySelector('#app') : document.querySelector('#app');
  
  // 启动您的应用
  // Vue 3 示例:
  // instance = createApp(App);
  // instance.mount(mountNode);
  
  // React 示例:
  // instance = ReactDOM.createRoot(mountNode);
  // instance.render(<App />);
  
  // 如果是其他框架，按相应方式启动
}

export async function unmount() {
  console.log('[ada-render] 应用卸载');
  
  // 卸载应用
  // Vue 3 示例:
  // instance && instance.unmount();
  
  // React 示例:
  // instance && instance.unmount();
  
  instance = null;
}

// 独立运行时的启动逻辑
if (!window.__POWERED_BY_QIANKUN__) {
  mount({});
}
```

### 2. 如果使用 webpack，添加公共路径配置

在应用根目录创建 `public-path.js`:

```javascript
// public-path.js
if (window.__POWERED_BY_QIANKUN__) {
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
```

然后在入口文件顶部导入：

```javascript
// src/main.js 第一行
import './public-path';
// ... 其他导入
```

### 3. 配置 webpack（如果需要）

在 `webpack.config.js` 或相应配置中：

```javascript
module.exports = {
  output: {
    library: 'ada-render',
    libraryTarget: 'umd',
    globalObject: 'window',
  },
  // ... 其他配置
};
```

### 4. 对于 Vite 项目

在 `vite.config.js` 中：

```javascript
import { defineConfig } from 'vite'

export default defineConfig({
  base: window.__POWERED_BY_QIANKUN__ ? '/ada-render/' : '/',
  build: {
    lib: {
      entry: 'src/main.js',
      name: 'ada-render',
      formats: ['umd']
    }
  }
})
```

## 快速测试

1. 确保 Ada Render 应用在 `localhost:8000` 运行
2. 添加上述生命周期函数
3. 在主应用中创建任务看板，应该能看到 Ada Render 应用

## 如果仍有问题

1. 检查浏览器控制台是否有CORS错误
2. 确认 Ada Render 应用能独立访问
3. 查看 qiankun 相关的错误日志

## 临时解决方案

如果暂时无法修改 Ada Render 应用，可以：

1. 先禁用微前端，使用原生任务看板
2. 或者使用我们提供的测试微应用进行功能验证

修改 `lib/microfrontend/apps.ts` 中的 `enabled: false` 来禁用特定微应用。
