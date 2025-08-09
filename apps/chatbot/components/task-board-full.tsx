'use client';

import { memo, useEffect, useState } from 'react';
import { useTaskBoard } from '@/hooks/use-task-board';
import { CrossIcon } from './icons';
import { Button } from './ui/button';

export function TaskBoardFull() {
  const { taskBoard, setTaskBoard } = useTaskBoard();
  const [iframeMounted, setIframeMounted] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (taskBoard.isVisible) {
      console.log('TaskBoardFull 变为可见，准备加载 iframe');
      // 延迟加载 iframe，确保容器已完全渲染
      const timer = setTimeout(() => {
        console.log('开始加载 iframe');
        setIframeMounted(true);
        setLoadError(null);
      }, 100);

      return () => clearTimeout(timer);
    } else {
      setIframeMounted(false);
      setLoadError(null);
    }
  }, [taskBoard.isVisible]);

  if (!taskBoard.isVisible) {
    return null;
  }

  const closeTaskBoard = () => {
    setIframeMounted(false);
    setTaskBoard((current) => ({
      ...current,
      isVisible: false,
    }));
  };

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      {/* Header */}
      <div className="border-b p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold">{taskBoard.title}</h1>
        </div>

        <Button variant="ghost" size="sm" onClick={closeTaskBoard}>
          <CrossIcon size={16} />
        </Button>
      </div>

      {/* Iframe Content */}
      <div className="flex-1 overflow-hidden relative">
        {loadError ? (
          <div className="size-full bg-red-50 flex items-center justify-center">
            <div className="text-center">
              <div className="text-red-600 mb-2">加载失败</div>
              <div className="text-sm text-red-400">{loadError}</div>
              <Button
                size="sm"
                variant="outline"
                className="mt-2"
                onClick={() => {
                  setLoadError(null);
                  setIframeMounted(false);
                  setTimeout(() => setIframeMounted(true), 100);
                }}
              >
                重试
              </Button>
            </div>
          </div>
        ) : !iframeMounted ? (
          <div className="size-full bg-muted animate-pulse flex items-center justify-center">
            <div className="text-muted-foreground">加载中...</div>
          </div>
        ) : (
          <iframe
            src="http://localhost:8000"
            className="size-full border-0"
            title="任务板应用"
            onLoad={() => console.log('iframe 加载完成')}
            onError={(e) => {
              console.error('iframe 加载失败', e);
              setLoadError(
                '无法连接到 http://localhost:3003，请确保服务正在运行',
              );
            }}
          />
        )}
      </div>
    </div>
  );
}

export default memo(TaskBoardFull);
