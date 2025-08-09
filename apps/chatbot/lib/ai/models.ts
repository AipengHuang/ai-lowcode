export const DEFAULT_CHAT_MODEL: string = 'chat-model';

export interface ChatModel {
  id: string;
  name: string;
  description: string;
}

export const chatModels: Array<ChatModel> = [
  {
    id: 'chat-model',
    name: 'GPT-4o Mini',
    description: 'Fast and efficient OpenAI model (默认)',
  },
  {
    id: 'chat-model-reasoning',
    name: 'GPT-4o Mini (Reasoning)',
    description: 'GPT-4o Mini with advanced reasoning',
  },
  {
    id: 'qwen-large',
    name: '通义千问 72B',
    description: '阿里云大型语言模型，适合复杂任务',
  },
  {
    id: 'qwen-small',
    name: '通义千问 7B',
    description: '阿里云轻量级模型，响应更快',
  },
];
