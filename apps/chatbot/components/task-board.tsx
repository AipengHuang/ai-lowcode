import { memo } from 'react';
import { LoaderIcon, CheckCircleFillIcon, InfoIcon, PlusIcon } from './icons';
import { toast } from 'sonner';
import { useTaskBoard } from '@/hooks/use-task-board';

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'done';
}

interface TaskBoardResult {
  id: string;
  title: string;
  tasks: Task[];
}

const getActionText = (
  type: 'create' | 'update',
  tense: 'present' | 'past',
) => {
  switch (type) {
    case 'create':
      return tense === 'present' ? '创建任务看板' : '已创建任务看板';
    case 'update':
      return tense === 'present' ? '更新任务看板' : '已更新任务看板';
    default:
      return null;
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'done':
      return (
        <div className="text-green-500">
          <CheckCircleFillIcon size={16} />
        </div>
      );
    case 'in-progress':
      return (
        <div className="text-blue-500">
          <InfoIcon size={16} />
        </div>
      );
    default:
      return (
        <div className="text-gray-400">
          <PlusIcon size={16} />
        </div>
      );
  }
};

interface TaskBoardToolResultProps {
  type: 'create' | 'update';
  result: TaskBoardResult;
  isReadonly: boolean;
}

function PureTaskBoardToolResult({
  type,
  result,
  isReadonly,
}: TaskBoardToolResultProps) {
  const { setTaskBoard } = useTaskBoard();

  const handleOpenTaskBoard = (event?: React.MouseEvent) => {
    if (isReadonly) {
      toast.error('共享聊天中暂不支持查看任务看板。');
      return;
    }

    const rect = event?.currentTarget?.getBoundingClientRect();
    const boundingBox = rect
      ? {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        }
      : {
          top: 0,
          left: 0,
          width: 0,
          height: 0,
        };

    setTaskBoard({
      id: result.id,
      title: result.title,
      tasks: result.tasks,
      isVisible: true,
      status: 'idle',
      boundingBox,
      useMicroApp: false,
    });
  };

  return (
    <button
      type="button"
      className="bg-background cursor-pointer border py-2 px-3 rounded-xl w-fit flex flex-row gap-3 items-start hover:bg-muted"
      onClick={handleOpenTaskBoard}
    >
      <div className="text-muted-foreground mt-1">
        <CheckCircleFillIcon size={16} />
      </div>
      <div className="text-left">
        {`${getActionText(type, 'past')} "${result.title}"`}
        <div className="text-xs text-muted-foreground mt-1">📋 原生模式</div>
      </div>
    </button>
  );
}

export const TaskBoardToolResult = memo(PureTaskBoardToolResult, () => true);

interface TaskBoardToolCallProps {
  type: 'create' | 'update';
  args: { title: string; tasks?: Task[] };
  isReadonly: boolean;
}

function PureTaskBoardToolCall({
  type,
  args,
  isReadonly,
}: TaskBoardToolCallProps) {
  const { setTaskBoard } = useTaskBoard();

  return (
    <button
      type="button"
      className="cursor-pointer w-fit border py-2 px-3 rounded-xl flex flex-row items-start justify-between gap-3"
      onClick={(event) => {
        if (isReadonly) {
          toast.error('共享聊天中暂不支持查看任务看板。');
          return;
        }

        const rect = event.currentTarget.getBoundingClientRect();

        const boundingBox = {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        };

        setTaskBoard((currentTaskBoard) => ({
          ...currentTaskBoard,
          isVisible: true,
          boundingBox,
        }));
      }}
    >
      <div className="flex flex-row gap-3 items-start">
        <div className="text-zinc-500 mt-1">
          <CheckCircleFillIcon size={16} />
        </div>

        <div className="text-left">
          {`${getActionText(type, 'present')} "${args.title}"`}
        </div>
      </div>

      <div className="animate-spin mt-1">
        <LoaderIcon />
      </div>
    </button>
  );
}

export const TaskBoardToolCall = memo(PureTaskBoardToolCall, () => true);
