import { generateUUID } from '@/lib/utils';
import { tool, type UIMessageStreamWriter } from 'ai';
import { z } from 'zod';
import type { Session } from 'next-auth';
import type { ChatMessage } from '@/lib/types';

interface CreateTaskBoardProps {
  session: Session;
  dataStream: UIMessageStreamWriter<ChatMessage>;
}

export const createTaskBoard = ({
  session,
  dataStream,
}: CreateTaskBoardProps) =>
  tool({
    description:
      '为用户创建一个任务管理看板。当用户需要管理任务、制定计划或组织工作时使用此工具。',
    inputSchema: z.object({
      title: z.string().describe('任务看板的标题'),
      tasks: z
        .array(
          z.object({
            title: z.string(),
            description: z.string().optional(),
            priority: z.enum(['low', 'medium', 'high']).default('medium'),
            status: z.enum(['todo', 'in-progress', 'done']).default('todo'),
          }),
        )
        .optional()
        .describe('初始任务列表'),
    }),
    execute: async ({ title, tasks = [] }) => {
      const id = generateUUID();

      // 为每个task添加id（如果没有的话）
      const tasksWithIds = tasks.map((task) => ({
        ...task,
        id: generateUUID(),
      }));

      // 发送任务看板数据
      dataStream.write({
        type: 'data-task-board-id',
        data: id,
        transient: true,
      });

      dataStream.write({
        type: 'data-task-board-title',
        data: title,
        transient: true,
      });

      dataStream.write({
        type: 'data-task-board-tasks',
        data: tasksWithIds,
        transient: true,
      });

      dataStream.write({
        type: 'data-task-board-clear',
        data: null,
        transient: true,
      });

      // 模拟创建过程
      await new Promise((resolve) => setTimeout(resolve, 1000));

      dataStream.write({
        type: 'data-task-board-finish',
        data: null,
        transient: true,
      });

      return {
        id,
        title,
        tasks: tasksWithIds,
        content: '任务看板已创建，用户可以查看和管理任务。',
      };
    },
  });
