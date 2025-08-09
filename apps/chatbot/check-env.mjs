// 检查环境变量
import { config } from 'dotenv';
config({ path: '.env.local' });

console.log('🔍 环境变量检查:');
console.log(
  'OPENROUTER_API_KEY:',
  process.env.OPENROUTER_API_KEY ? '✅ 已设置' : '❌ 未设置',
);
console.log(
  'POSTGRES_URL:',
  process.env.POSTGRES_URL ? '✅ 已设置' : '❌ 未设置',
);
console.log(
  'AUTH_SECRET:',
  process.env.AUTH_SECRET ? '✅ 已设置' : '❌ 未设置',
);

if (process.env.OPENROUTER_API_KEY) {
  console.log(
    '\n🚀 OpenRouter API Key 前10位:',
    `${process.env.OPENROUTER_API_KEY.substring(0, 10)}...`,
  );
}
