import { defineConfig } from "umi";

export default defineConfig({
  routes: [
    { path: "/", component: "index" },
    { path: "/render/:scenarioName?", component: "render" },
    { path: "/docs", component: "docs" },
  ],
  npmClient: 'pnpm',
  title: 'Ada Lowcode 渲染器',
  hash: true,
  
  // 引入全局样式
  styles: [
    './src/global.css',
  ],
  // 构建输出配置
  outputPath: 'dist',
  publicPath: '/',
});