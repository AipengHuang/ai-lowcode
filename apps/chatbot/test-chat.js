// 测试聊天API
const fetch = require('node-fetch');

async function testChatAPI() {
  try {
    console.log('🧪 测试聊天API...');

    const response = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: 'next-auth.session-token=test', // 模拟会话
      },
      body: JSON.stringify({
        id: `test-chat-${Date.now()}`,
        message: {
          id: `msg-${Date.now()}`,
          role: 'user',
          parts: [{ type: 'text', text: '你好' }],
        },
        selectedChatModel: 'chat-model',
        selectedVisibilityType: 'private',
      }),
    });

    const responseText = await response.text();
    console.log('HTTP状态:', response.status);
    console.log('响应头:', Object.fromEntries(response.headers.entries()));
    console.log('响应体 (前200字符):', responseText.substring(0, 200));

    if (response.status === 307) {
      console.log('✅ 重定向到认证 (正常行为)');
    } else if (response.status === 200) {
      console.log('✅ 聊天API正常响应');
    } else {
      console.log('❌ 聊天API异常');
    }
  } catch (error) {
    console.log('❌ 测试失败:', error.message);
  }
}

testChatAPI();
