// 调试数据库查询
require('dotenv').config({ path: '.env.local' });
const { drizzle } = require('drizzle-orm/postgres-js');
const postgres = require('postgres');
const { eq, count, and, gte } = require('drizzle-orm');

// 简化的schema定义用于测试
const client = postgres(process.env.POSTGRES_URL);
const db = drizzle(client);

async function testQuery() {
  try {
    console.log('测试数据库连接...');

    // 测试基本查询
    const result = await client`
      SELECT COUNT(*) as count 
      FROM "Message_v2" m 
      JOIN "Chat" c ON m."chatId" = c.id 
      WHERE c."userId" = '60595a55-4ed3-4518-b8f7-b3d98448fcf1'
    `;

    console.log('用户消息数量:', result[0]?.count || 0);
    console.log('✅ 数据库查询成功');
  } catch (error) {
    console.log('❌ 数据库查询失败:', error.message);
    console.log('错误详情:', error);
  } finally {
    await client.end();
  }
}

testQuery();
