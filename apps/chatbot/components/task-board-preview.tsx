'use client';

import {
  memo,
  type MouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { CheckCircleFillIcon, FullscreenIcon, LoaderIcon } from './icons';

import { TaskBoardToolCall, TaskBoardToolResult } from './task-board';
import { useTaskBoard } from '@/hooks/use-task-board';
import { ClientOnly } from './microfrontend/client-only';

import equal from 'fast-deep-equal';

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'done';
}

interface TaskBoardPreviewProps {
  isReadonly: boolean;
  result?: {
    id: string;
    title: string;
    tasks: Task[];
  };
  args?: {
    title: string;
    tasks?: Task[];
  };
}

export function TaskBoardPreview({
  isReadonly,
  result,
  args,
}: TaskBoardPreviewProps) {
  const { taskBoard, setTaskBoard } = useTaskBoard();
  const hitboxRef = useRef<HTMLDivElement>(null);

  const prevTaskBoardId = useRef<string>('');

  useEffect(() => {
    const boundingBox = hitboxRef.current?.getBoundingClientRect();

    if (
      taskBoard.id &&
      boundingBox &&
      taskBoard.id !== prevTaskBoardId.current
    ) {
      prevTaskBoardId.current = taskBoard.id;
      setTaskBoard((taskBoard) => ({
        ...taskBoard,
        boundingBox: {
          left: boundingBox.x,
          top: boundingBox.y,
          width: boundingBox.width,
          height: boundingBox.height,
        },
      }));
    }
  }, [taskBoard.id, setTaskBoard]);

  if (taskBoard.isVisible) {
    if (result) {
      return (
        <TaskBoardToolResult
          type="create"
          result={result}
          isReadonly={isReadonly}
        />
      );
    }

    if (args) {
      return (
        <TaskBoardToolCall type="create" args={args} isReadonly={isReadonly} />
      );
    }
  }

  if (taskBoard.status === 'streaming') {
    return <LoadingSkeleton />;
  }

  const boardData = result || {
    title: taskBoard.title || args?.title || '',
    tasks: taskBoard.tasks || args?.tasks || [],
    id: taskBoard.id || 'preview',
  };

  return (
    <div className="relative w-full cursor-pointer">
      <HitboxLayer
        hitboxRef={hitboxRef}
        result={result}
        setTaskBoard={setTaskBoard}
      />
      <TaskBoardHeader title={boardData.title} isStreaming={false} />
      <TaskBoardContent />
    </div>
  );
}

const LoadingSkeleton = () => (
  <div className="w-full">
    <div className="p-4 border rounded-t-2xl flex flex-row gap-2 items-center justify-between dark:bg-muted h-[57px] dark:border-zinc-700 border-b-0">
      <div className="flex flex-row items-center gap-3">
        <div className="text-muted-foreground">
          <div className="animate-pulse rounded-md size-4 bg-muted-foreground/20" />
        </div>
        <div className="animate-pulse rounded-lg h-4 bg-muted-foreground/20 w-24" />
      </div>
      <div>
        <FullscreenIcon />
      </div>
    </div>
    <div className="overflow-y-scroll border rounded-b-2xl p-8 pt-4 bg-muted border-t-0 dark:border-zinc-700">
      <div className="flex flex-col gap-4 w-full">
        <div className="animate-pulse rounded-lg h-4 bg-muted-foreground/20 w-48" />
        <div className="animate-pulse rounded-lg h-4 bg-muted-foreground/20 w-3/4" />
        <div className="animate-pulse rounded-lg h-4 bg-muted-foreground/20 w-1/2" />
      </div>
    </div>
  </div>
);

const PureHitboxLayer = ({
  hitboxRef,
  result,
  setTaskBoard,
}: {
  hitboxRef: React.RefObject<HTMLDivElement>;
  result: any;
  setTaskBoard: (updaterFn: any | ((current: any) => any)) => void;
}) => {
  const handleClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      const boundingBox = event.currentTarget.getBoundingClientRect();

      setTaskBoard((taskBoard: any) =>
        taskBoard.status === 'streaming'
          ? { ...taskBoard, isVisible: true }
          : {
            ...taskBoard,
            title: result.title,
            id: result.id,
            tasks: result.tasks,
            isVisible: true,
            boundingBox: {
              left: boundingBox.x,
              top: boundingBox.y,
              width: boundingBox.width,
              height: boundingBox.height,
            },
          },
      );
    },
    [setTaskBoard, result],
  );

  return (
    <div
      className="size-full absolute top-0 left-0 rounded-xl z-10"
      ref={hitboxRef}
      onClick={handleClick}
      role="presentation"
      aria-hidden="true"
    >
      <div className="w-full p-4 flex justify-end items-center">
        <div className="absolute right-[9px] top-[13px] p-2 hover:dark:bg-zinc-700 rounded-md hover:bg-zinc-100">
          <FullscreenIcon />
        </div>
      </div>
    </div>
  );
};

const HitboxLayer = memo(PureHitboxLayer, (prevProps, nextProps) => {
  if (!equal(prevProps.result, nextProps.result)) return false;
  return true;
});

const PureTaskBoardHeader = ({
  title,
  isStreaming,
}: {
  title: string;
  isStreaming: boolean;
}) => (
  <div className="p-4 border rounded-t-2xl flex flex-row gap-2 items-start sm:items-center justify-between dark:bg-muted border-b-0 dark:border-zinc-700">
    <div className="flex flex-row items-start sm:items-center gap-3">
      <div className="text-muted-foreground">
        {isStreaming ? (
          <div className="animate-spin">
            <LoaderIcon />
          </div>
        ) : (
          <CheckCircleFillIcon size={16} />
        )}
      </div>
      <div className="-translate-y-1 sm:translate-y-0 font-medium">{title}</div>
    </div>
    <div className="w-8" />
  </div>
);

const TaskBoardHeader = memo(PureTaskBoardHeader, (prevProps, nextProps) => {
  if (prevProps.title !== nextProps.title) return false;
  if (prevProps.isStreaming !== nextProps.isStreaming) return false;
  return true;
});

const TaskBoardContent = () => {
  return (
    <div className="h-[257px] border rounded-b-2xl bg-muted border-t-0 dark:border-zinc-700 flex flex-col">
      <div className="flex-1 overflow-hidden">
        <ClientOnly
          fallback={<div className="size-full bg-muted animate-pulse" />}
        >
          <iframe
            src="http://localhost:8000"
            className="size-full border-0"
            title="任务板预览"
          />
        </ClientOnly>
      </div>
    </div>
  );
};
