# OpenRouter + 通义千问配置指南

## 环境变量配置

将以下环境变量添加到你的 `.env.local` 文件中：

```bash
# 认证密钥 (生成方式: openssl rand -base64 32)
AUTH_SECRET=your_auth_secret_here

# OpenRouter API 密钥 (从 https://openrouter.ai/keys 获取)
OPENROUTER_API_KEY=sk-or-v1-xxxxxx

# Vercel 存储服务 (自动创建)
BLOB_READ_WRITE_TOKEN=****
POSTGRES_URL=****
REDIS_URL=****
```

## 启动步骤

1. 安装依赖：
```bash
pnpm install
```

2. 配置环境变量：
```bash
cp .env.example .env.local
# 编辑 .env.local 填入实际的 API 密钥
```

3. 数据库迁移：
```bash
pnpm db:migrate
```

4. 启动开发服务器：
```bash
pnpm dev
```

## Vercel 部署配置

### 1. 环境变量设置
在 Vercel Dashboard → Project Settings → Environment Variables 中添加：
- `AUTH_SECRET`
- `OPENROUTER_API_KEY`
- `POSTGRES_URL` (通过 Vercel Postgres 自动生成)
- `BLOB_READ_WRITE_TOKEN` (通过 Vercel Blob 自动生成)
- `REDIS_URL` (通过 Vercel KV 自动生成)

### 2. 集成服务
在 Vercel Dashboard → Integrations 中添加：
- **Vercel Postgres** - 数据库
- **Vercel Blob** - 文件存储
- **Vercel KV** - Redis 缓存

### 3. 构建设置
- Framework Preset: Next.js
- Build Command: `pnpm build`
- Install Command: `pnpm install`

## 模型配置

当前配置使用以下通义千问模型：
- **主聊天模型**: `qwen/qwen-2.5-72b-instruct`
- **推理模型**: `qwen/qwen-2.5-72b-instruct` (带推理中间件)
- **标题生成**: `qwen/qwen-2.5-7b-instruct`
- **文档生成**: `qwen/qwen-2.5-72b-instruct`

可以在 `lib/ai/providers.ts` 中修改模型配置。

## 故障排除

1. **API 密钥错误**：确保从 https://openrouter.ai/keys 获取正确的 API 密钥
2. **数据库连接错误**：确保 Postgres 数据库已创建并运行迁移
3. **存储错误**：确保 Vercel Blob 和 KV 服务已正确配置

## OpenRouter 优势

- 统一 API 访问 300+ 模型
- 按使用量付费，无月费
- 高可用性和自动故障转移
- 支持最新模型版本
- 透明的定价显示