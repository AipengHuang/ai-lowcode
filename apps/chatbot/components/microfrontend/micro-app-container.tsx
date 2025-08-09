'use client';

import { useEffect, useRef, useState } from 'react';
import { loadMicroApp, type MicroApp } from 'qiankun';
import type { MicroAppConfig } from '@/lib/microfrontend/apps';
import { Skeleton } from '@/components/ui/skeleton';
import { ClientOnly } from './client-only';

interface MicroAppContainerProps {
  /** 微应用配置 */
  appConfig: MicroAppConfig;
  /** 容器类名 */
  className?: string;
  /** 自定义样式 */
  style?: React.CSSProperties;
  /** 加载状态变化回调 */
  onLoadingChange?: (loading: boolean) => void;
  /** 错误回调 */
  onError?: (error: Error) => void;
}

/**
 * 微应用容器组件 - 用于动态加载和卸载微应用
 */
export function MicroAppContainer({
  appConfig,
  className = '',
  style,
  onLoadingChange,
  onError,
}: MicroAppContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const microAppRef = useRef<MicroApp | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 确保只在客户端执行
    if (typeof window === 'undefined' || !containerRef.current) return;

    const loadApp = async () => {
      try {
        console.log('[MicroAppContainer] 开始加载微应用:', {
          name: appConfig.name,
          entry: appConfig.entry,
          container: appConfig.container
        });
        setLoading(true);
        setError(null);
        onLoadingChange?.(true);

        // 如果已有微应用实例，先卸载
        if (microAppRef.current) {
          console.log('[MicroAppContainer] 卸载已有微应用实例');
          await microAppRef.current.unmount();
          microAppRef.current = null;
        }

        // 加载新的微应用
        const container = containerRef.current;
        if (!container) {
          console.error('[MicroAppContainer] 容器元素不存在');
          return;
        }

        console.log(
          '[MicroAppContainer] 容器准备就绪，开始加载微应用:',
          container,
        );

        const microApp = loadMicroApp({
          name: appConfig.name,
          entry: appConfig.entry,
          container,
          props: {
            ...appConfig.props,
            // 传递主应用的一些配置给子应用
            mainApp: {
              theme: 'light', // 可以从主应用的主题状态获取
              locale: 'zh-CN',
            },
          },
        });

        console.log('[MicroAppContainer] 微应用实例创建成功:', microApp);

        microAppRef.current = microApp;

        // 监听微应用加载状态
        microApp.mountPromise
          .then(() => {
            setLoading(false);
            onLoadingChange?.(false);
          })
          .catch((err) => {
            const errorMsg = `加载微应用 ${appConfig.name} 失败: ${err.message}`;
            setError(errorMsg);
            onError?.(new Error(errorMsg));
            setLoading(false);
            onLoadingChange?.(false);
          });
      } catch (err) {
        const errorMsg = `初始化微应用 ${appConfig.name} 失败: ${err instanceof Error ? err.message : '未知错误'}`;
        setError(errorMsg);
        onError?.(new Error(errorMsg));
        setLoading(false);
        onLoadingChange?.(false);
      }
    };

    // 延迟加载，确保DOM已准备好
    const timer = setTimeout(loadApp, 100);

    // 清理函数
    return () => {
      clearTimeout(timer);
      if (microAppRef.current) {
        microAppRef.current.unmount().catch(console.error);
        microAppRef.current = null;
      }
    };
  }, [appConfig.name, appConfig.entry, onLoadingChange, onError]);

  if (error) {
    return (
      <div
        className={`p-4 border border-red-200 rounded-lg bg-red-50 ${className}`}
        style={style}
      >
        <div className="flex items-center gap-2 text-red-600">
          <span className="text-sm">⚠️</span>
          <span className="text-sm font-medium">微应用加载失败</span>
        </div>
        <p className="mt-2 text-sm text-red-600">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-2 px-3 py-1 text-xs text-red-600 border border-red-300 rounded hover:bg-red-100"
        >
          重新加载
        </button>
      </div>
    );
  }

  return (
    <ClientOnly
      fallback={
        <div className={`relative ${className}`} style={style}>
          <div className="p-4">
            <div className="space-y-3">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-20" />
                <Skeleton className="h-20" />
              </div>
            </div>
          </div>
        </div>
      }
    >
      <div className={`relative ${className}`} style={style}>
        {loading && (
          <div className="absolute inset-0 z-10 bg-background/80 backdrop-blur-sm">
            <div className="p-4">
              <div className="space-y-3">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="grid grid-cols-2 gap-4">
                  <Skeleton className="h-20" />
                  <Skeleton className="h-20" />
                </div>
              </div>
            </div>
          </div>
        )}
        <div
          ref={containerRef}
          id={appConfig.container.replace('#', '')}
          className="min-h-[200px] w-full"
        />
      </div>
    </ClientOnly>
  );
}
