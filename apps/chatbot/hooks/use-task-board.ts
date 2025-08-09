import { create } from 'zustand';

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'done';
}

export interface UITaskBoard {
  title: string;
  id: string;
  tasks: Task[];
  isVisible: boolean;
  status: 'streaming' | 'idle';
  boundingBox: {
    top: number;
    left: number;
    width: number;
    height: number;
  };
  useMicroApp?: boolean;
}

export const initialTaskBoardData: UITaskBoard = {
  title: '',
  id: '',
  tasks: [],
  isVisible: false,
  status: 'idle',
  boundingBox: {
    top: 0,
    left: 0,
    width: 0,
    height: 0,
  },
};

interface TaskBoardStore {
  taskBoard: UITaskBoard;
  setTaskBoard: (
    updaterFn: UITaskBoard | ((currentTaskBoard: UITaskBoard) => UITaskBoard),
  ) => void;
  metadata: Record<string, any>;
  setMetadata: (
    updaterFn:
      | Record<string, any>
      | ((currentMetadata: Record<string, any>) => Record<string, any>),
  ) => void;
}

export const useTaskBoard = create<TaskBoardStore>((set) => ({
  taskBoard: initialTaskBoardData,
  setTaskBoard: (updaterFn) =>
    set((state) => ({
      taskBoard:
        typeof updaterFn === 'function'
          ? updaterFn(state.taskBoard)
          : updaterFn,
    })),
  metadata: {},
  setMetadata: (updaterFn) =>
    set((state) => ({
      metadata:
        typeof updaterFn === 'function' ? updaterFn(state.metadata) : updaterFn,
    })),
}));
