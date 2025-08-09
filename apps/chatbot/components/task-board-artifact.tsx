'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  type Dispatch,
  memo,
  type SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { useWindowSize } from 'usehooks-ts';
import type { Vote } from '@/lib/db/schema';
import { useTaskBoard } from '@/hooks/use-task-board';
import { useSidebar } from './ui/sidebar';
import type { UseChatHelpers } from '@ai-sdk/react';
import type { VisibilityType } from './visibility-selector';
import type { Attachment, ChatMessage } from '@/lib/types';

import { ArtifactMessages } from './artifact-messages';
import { MultimodalInput } from './multimodal-input';
import { CrossIcon } from './icons';
import { Button } from './ui/button';

interface TaskBoardArtifactProps {
  chatId: string;
  input: string;
  setInput: Dispatch<SetStateAction<string>>;
  status: UseChatHelpers<ChatMessage>['status'];
  stop: UseChatHelpers<ChatMessage>['stop'];
  attachments: Attachment[];
  setAttachments: Dispatch<SetStateAction<Attachment[]>>;
  messages: ChatMessage[];
  setMessages: UseChatHelpers<ChatMessage>['setMessages'];
  votes: Array<Vote> | undefined;
  sendMessage: UseChatHelpers<ChatMessage>['sendMessage'];
  regenerate: UseChatHelpers<ChatMessage>['regenerate'];
  isReadonly: boolean;
  selectedVisibilityType: VisibilityType;
}

function PureTaskBoardArtifact({
  chatId,
  input,
  setInput,
  status,
  stop,
  attachments,
  setAttachments,
  sendMessage,
  messages,
  setMessages,
  regenerate,
  votes,
  isReadonly,
  selectedVisibilityType,
}: TaskBoardArtifactProps) {
  const { taskBoard, setTaskBoard } = useTaskBoard();
  const { open: isSidebarOpen } = useSidebar();
  const { width: windowWidth, height: windowHeight } = useWindowSize();
  const isMobile = windowWidth ? windowWidth < 768 : false;

  const closeTaskBoard = useCallback(() => {
    setTaskBoard((current) => ({
      ...current,
      isVisible: false,
    }));
  }, [setTaskBoard]);

  return (
    <AnimatePresence>
      {taskBoard.isVisible && (
        <motion.div
          data-testid="task-board-artifact"
          className="flex flex-row h-dvh w-dvw fixed top-0 left-0 z-50 bg-transparent"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.4 } }}
        >
          {!isMobile && (
            <motion.div
              className="fixed bg-background h-dvh"
              initial={{
                width: isSidebarOpen ? windowWidth - 256 : windowWidth,
                right: 0,
              }}
              animate={{ width: windowWidth, right: 0 }}
              exit={{
                width: isSidebarOpen ? windowWidth - 256 : windowWidth,
                right: 0,
              }}
            />
          )}

          {!isMobile && (
            <motion.div
              className="relative w-[400px] bg-muted dark:bg-background h-dvh shrink-0"
              initial={{ opacity: 0, x: 10, scale: 1 }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
                transition: {
                  delay: 0.2,
                  type: 'spring',
                  stiffness: 200,
                  damping: 30,
                },
              }}
              exit={{
                opacity: 0,
                x: 0,
                scale: 1,
                transition: { duration: 0 },
              }}
            >
              <div className="flex flex-col h-full justify-between items-center">
                <ArtifactMessages
                  chatId={chatId}
                  status={status}
                  votes={votes}
                  messages={messages}
                  setMessages={setMessages}
                  regenerate={regenerate}
                  isReadonly={isReadonly}
                  artifactStatus={taskBoard.status}
                />

                <form className="flex flex-row gap-2 relative items-end w-full px-4 pb-4">
                  <MultimodalInput
                    chatId={chatId}
                    input={input}
                    setInput={setInput}
                    status={status}
                    stop={stop}
                    attachments={attachments}
                    setAttachments={setAttachments}
                    messages={messages}
                    sendMessage={sendMessage}
                    className="bg-background dark:bg-muted"
                    setMessages={setMessages}
                    selectedVisibilityType={selectedVisibilityType}
                  />
                </form>
              </div>
            </motion.div>
          )}

          <motion.div
            className="fixed dark:bg-muted bg-background h-dvh flex flex-col overflow-y-scroll md:border-l dark:border-zinc-700 border-zinc-200"
            initial={
              isMobile
                ? {
                  opacity: 1,
                  x: taskBoard.boundingBox.left,
                  y: taskBoard.boundingBox.top,
                  height: taskBoard.boundingBox.height,
                  width: taskBoard.boundingBox.width,
                  borderRadius: 50,
                }
                : {
                  opacity: 1,
                  x: taskBoard.boundingBox.left,
                  y: taskBoard.boundingBox.top,
                  height: taskBoard.boundingBox.height,
                  width: taskBoard.boundingBox.width,
                  borderRadius: 50,
                }
            }
            animate={
              isMobile
                ? {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  height: windowHeight,
                  width: windowWidth ? windowWidth : 'calc(100dvw)',
                  borderRadius: 0,
                  transition: {
                    delay: 0,
                    type: 'spring',
                    stiffness: 200,
                    damping: 30,
                    duration: 5000,
                  },
                }
                : {
                  opacity: 1,
                  x: 400,
                  y: 0,
                  height: windowHeight,
                  width: windowWidth
                    ? windowWidth - 400
                    : 'calc(100dvw-400px)',
                  borderRadius: 0,
                  transition: {
                    delay: 0,
                    type: 'spring',
                    stiffness: 200,
                    damping: 30,
                    duration: 5000,
                  },
                }
            }
            exit={{
              opacity: 0,
              scale: 0.5,
              transition: {
                delay: 0.1,
                type: 'spring',
                stiffness: 600,
                damping: 30,
              },
            }}
          >
            <div className="p-2 flex flex-row justify-between items-start">
              <div className="flex flex-row gap-4 items-start">
                <Button variant="ghost" size="sm" onClick={closeTaskBoard}>
                  <CrossIcon size={16} />
                </Button>

                <div className="flex flex-col">
                  <div className="font-medium">{taskBoard.title}</div>
                  <div className="text-sm text-muted-foreground">
                    任务看板 • {taskBoard.tasks.length} 个任务
                  </div>
                </div>
              </div>
            </div>

            <div className="dark:bg-background bg-background h-full overflow-hidden !max-w-full">
              <TaskBoardContent />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 任务看板内容组件
function TaskBoardContent() {
  const [iframeMounted, setIframeMounted] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    // 延迟加载 iframe，确保容器已完全渲染
    const timer = setTimeout(() => {
      console.log('TaskBoardArtifact: 开始加载 iframe');
      setIframeMounted(true);
      setLoadError(null);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="size-full relative">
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
                setTimeout(() => setIframeMounted(true), 200);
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
          onLoad={() => console.log('TaskBoardArtifact: iframe 加载完成')}
          onError={(e) => {
            console.error('TaskBoardArtifact: iframe 加载失败', e);
            setLoadError(
              '无法连接到 http://localhost:8000，请确保服务正在运行',
            );
          }}
        />
      )}
    </div>
  );
}

export const TaskBoardArtifact = memo(
  PureTaskBoardArtifact,
  (prevProps, nextProps) => {
    if (prevProps.status !== nextProps.status) return false;
    if (prevProps.input !== nextProps.input) return false;
    if (prevProps.messages.length !== nextProps.messages.length) return false;
    if (prevProps.selectedVisibilityType !== nextProps.selectedVisibilityType)
      return false;
    return true;
  },
);
