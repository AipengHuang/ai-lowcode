'use client';

import { useEffect, useRef } from 'react';
import { artifactDefinitions } from './artifact';
import { initialArtifactData, useArtifact } from '@/hooks/use-artifact';
import {
  useTaskBoard,
  type UITaskBoard,
} from '@/hooks/use-task-board';
import { useDataStream } from './data-stream-provider';

export function DataStreamHandler() {
  const { dataStream } = useDataStream();

  const { artifact, setArtifact, setMetadata } = useArtifact();
  const { taskBoard, setTaskBoard } = useTaskBoard();
  const lastProcessedIndex = useRef(-1);

  useEffect(() => {
    if (!dataStream?.length) return;

    const newDeltas = dataStream.slice(lastProcessedIndex.current + 1);
    lastProcessedIndex.current = dataStream.length - 1;

    newDeltas.forEach((delta) => {
      const artifactDefinition = artifactDefinitions.find(
        (artifactDefinition) => artifactDefinition.kind === artifact.kind,
      );

      if (artifactDefinition?.onStreamPart) {
        artifactDefinition.onStreamPart({
          streamPart: delta,
          setArtifact,
          setMetadata,
        });
      }

      // 处理 Artifact 数据流
      setArtifact((draftArtifact) => {
        if (!draftArtifact) {
          return { ...initialArtifactData, status: 'streaming' };
        }

        switch (delta.type) {
          case 'data-id':
            return {
              ...draftArtifact,
              documentId: delta.data,
              status: 'streaming',
            };

          case 'data-title':
            return {
              ...draftArtifact,
              title: delta.data,
              status: 'streaming',
            };

          case 'data-kind':
            return {
              ...draftArtifact,
              kind: delta.data,
              status: 'streaming',
            };

          case 'data-clear':
            return {
              ...draftArtifact,
              content: '',
              status: 'streaming',
            };

          case 'data-finish':
            return {
              ...draftArtifact,
              status: 'idle',
            };

          default:
            return draftArtifact;
        }
      });

      // 处理 TaskBoard 数据流
      setTaskBoard((draftTaskBoard: UITaskBoard) => {
        switch (delta.type) {
          case 'data-task-board-id': 
            return {
              ...draftTaskBoard,
              id: delta.data,
              status: 'streaming',
            };

          case 'data-task-board-title':
            return {
              ...draftTaskBoard,
              title: delta.data,
              status: 'streaming',
            };

          case 'data-task-board-tasks':
            return {
              ...draftTaskBoard,
              tasks: delta.data,
              status: 'streaming',
            };

          case 'data-task-board-clear':
            return {
              ...draftTaskBoard,
              status: 'streaming',
            };

          case 'data-task-board-finish':
            return {
              ...draftTaskBoard,
              status: 'idle',
            };

          default:
            return draftTaskBoard;
        }
      });
    });
  }, [dataStream, setArtifact, setMetadata, setTaskBoard, artifact, taskBoard]);

  return null;
}
