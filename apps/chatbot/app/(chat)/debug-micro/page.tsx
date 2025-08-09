'use client';

import { useState, useEffect } from 'react';
import { MicroAppContainer } from '@/components/microfrontend/micro-app-container';
import {
  getMicroAppByName,
  getEnabledMicroApps,
} from '@/lib/microfrontend/apps';
import { useQiankun } from '@/lib/microfrontend/qiankun-provider';

export default function DebugMicroPage() {
  const [selectedApp, setSelectedApp] = useState<string>('test-micro-app');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { initialized, microApps } = useQiankun();
  const enabledApps = getEnabledMicroApps();
  const selectedAppConfig = getMicroAppByName(selectedApp);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">微前端调试页面</h1>

        {/* 状态信息 */}
        <div className="bg-muted p-4 rounded-lg mb-6">
          <h2 className="text-lg font-semibold mb-2">系统状态</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">qiankun初始化: </span>
              <span className={initialized ? 'text-green-600' : 'text-red-600'}>
                {initialized ? '✅ 已完成' : '❌ 未完成'}
              </span>
            </div>
            <div>
              <span className="font-medium">已注册微应用: </span>
              <span className="text-blue-600">{microApps.length} 个</span>
            </div>
          </div>
        </div>

        {/* 微应用选择 */}
        <div className="bg-muted p-4 rounded-lg mb-6">
          <h2 className="text-lg font-semibold mb-2">选择微应用</h2>
          <div className="flex gap-2 flex-wrap">
            {enabledApps.map((app) => (
              <button
                key={app.name}
                onClick={() => setSelectedApp(app.name)}
                className={`px-4 py-2 rounded text-sm ${
                  selectedApp === app.name
                    ? 'bg-blue-500 text-white'
                    : 'bg-background hover:bg-accent'
                }`}
              >
                {app.icon} {app.description}
              </button>
            ))}
          </div>

          {selectedAppConfig && (
            <div className="mt-4 p-3 bg-background rounded text-sm">
              <div>
                <strong>名称:</strong> {selectedAppConfig.name}
              </div>
              <div>
                <strong>入口:</strong> {selectedAppConfig.entry}
              </div>
              <div>
                <strong>容器:</strong> {selectedAppConfig.container}
              </div>
              <div>
                <strong>激活规则:</strong> {selectedAppConfig.activeRule}
              </div>
            </div>
          )}
        </div>

        {/* 加载状态 */}
        {loading && (
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
            <div className="flex items-center gap-2">
              <div className="animate-spin w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
              <span>正在加载微应用...</span>
            </div>
          </div>
        )}

        {/* 错误信息 */}
        {error && (
          <div className="bg-red-50 border border-red-200 p-4 rounded-lg mb-6">
            <div className="text-red-800">
              <strong>错误:</strong> {error}
            </div>
          </div>
        )}

        {/* 微应用容器 */}
        <div className="border rounded-lg overflow-hidden">
          <div className="bg-muted p-4 border-b">
            <h2 className="text-lg font-semibold">微应用预览区域</h2>
            <p className="text-sm text-muted-foreground mt-1">
              当前应用: {selectedAppConfig?.description || '未选择'}
            </p>
          </div>

          <div className="h-[600px] relative bg-background">
            {selectedAppConfig && initialized ? (
              <MicroAppContainer
                appConfig={selectedAppConfig}
                className="h-full w-full"
                onLoadingChange={setLoading}
                onError={(err) => setError(err.message)}
              />
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                {!initialized ? 'qiankun未初始化' : '请选择一个微应用'}
              </div>
            )}
          </div>
        </div>

        {/* 调试信息 */}
        <div className="mt-6 bg-muted p-4 rounded-lg">
          <h3 className="font-semibold mb-2">调试信息</h3>
          <div className="text-xs space-y-1 font-mono">
            <div>• 打开浏览器控制台查看详细日志</div>
            <div>• 检查网络请求确认微应用资源加载</div>
            <div>• 确认微应用端口是否正确启动</div>
          </div>
        </div>
      </div>
    </div>
  );
}
