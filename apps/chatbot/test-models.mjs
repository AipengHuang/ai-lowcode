// 测试OpenRouter模型可用性
import { config } from 'dotenv';
config({ path: '.env.local' });

async function testModels() {
  const models = [
    'openai/gpt-4o-mini',
    'qwen/qwen-2.5-72b-instruct',
    'qwen/qwen-2.5-7b-instruct',
  ];

  console.log('🧪 测试OpenRouter模型可用性...\n');

  for (const model of models) {
    try {
      const response = await fetch(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://localhost:3000',
            'X-Title': 'AI Chatbot Test',
          },
          body: JSON.stringify({
            model: model,
            messages: [{ role: 'user', content: 'Hi' }],
            max_tokens: 5,
          }),
        },
      );

      if (response.ok) {
        console.log(`✅ ${model} - 可用`);
      } else {
        const error = await response.text();
        console.log(`❌ ${model} - 错误: ${response.status}`);
      }
    } catch (error) {
      console.log(`❌ ${model} - 异常: ${error.message}`);
    }
  }
}

testModels();
