import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from 'ai';
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import {
  artifactModel,
  chatModel,
  reasoningModel,
  titleModel,
} from './models.test';
import { isTestEnvironment } from '../constants';

// 使用OpenAI兼容方式配置OpenRouter
const openrouter = createOpenAICompatible({
  name: 'openrouter',
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
  headers: {
    'HTTP-Referer': 'https://your-site.com', // 可选：你的网站域名
    'X-Title': 'AI Chatbot', // 可选：应用名称
  },
});

export const myProvider = isTestEnvironment
  ? customProvider({
      languageModels: {
        'chat-model': chatModel,
        'chat-model-reasoning': reasoningModel,
        'title-model': titleModel,
        'artifact-model': artifactModel,
      },
    })
  : customProvider({
      languageModels: {
        // 默认使用GPT-4o-mini，保留通义千问
        'chat-model': openrouter('openai/gpt-4o-mini'),
        'chat-model-reasoning': wrapLanguageModel({
          model: openrouter('openai/gpt-4o-mini'),
          middleware: extractReasoningMiddleware({ tagName: 'think' }),
        }),
        'title-model': openrouter('openai/gpt-4o-mini'),
        'artifact-model': openrouter('openai/gpt-4o-mini'),
        // 通义千问模型备选
        'qwen-large': openrouter('qwen/qwen-2.5-72b-instruct'),
        'qwen-small': openrouter('qwen/qwen-2.5-7b-instruct'),
      },
    });
