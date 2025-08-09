'use client';

import { useEffect, useState } from 'react';
import { MicroAppContainer } from '@/components/microfrontend/micro-app-container';
import { getMicroAppByName } from '@/lib/microfrontend/apps';

export default function MicroDebugPage() {
  const [logs, setLogs] = useState<string[]>([]);
  const [adaConfig] = useState(() => getMicroAppByName('ada-render'));
  
  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${timestamp}] ${message}`]);
  };

  useEffect(() => {
    addLog('页面初始化');
    return () => addLog('页面卸载');
  }, []);

  if (!adaConfig) {
    return (
      <div className="p-4">
        <h1 className="text-xl font-bold mb-4">微应用调试 - Ada Render配置未找到</h1>
      </div>
    );
  }

  return (
    <div className="p-4 h-screen flex flex-col">
      <h1 className="text-xl font-bold mb-4">微应用调试 - Ada Render</h1>
      
      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* 微应用容器 */}
        <div className="border rounded-lg">
          <div className="p-2 bg-gray-100 border-b">
            <h2 className="font-medium">Ada Render 微应用</h2>
            <p className="text-sm text-gray-600">Entry: {adaConfig.entry}</p>
          </div>
          <div className="h-96">
            <MicroAppContainer
              appConfig={adaConfig}
              className="h-full"
              onLoadingChange={(loading) => addLog(`加载状态: ${loading ? '加载中' : '完成'}`)}
              onError={(error) => addLog(`错误: ${error.message}`)}
            />
          </div>
        </div>

        {/* 日志面板 */}
        <div className="border rounded-lg">
          <div className="p-2 bg-gray-100 border-b">
            <h2 className="font-medium">调试日志</h2>
            <button 
              onClick={() => setLogs([])}
              className="text-sm text-blue-600 hover:underline"
            >
              清空日志
            </button>
          </div>
          <div className="p-2 h-96 overflow-y-auto bg-black text-green-400 font-mono text-sm">
            {logs.map((log, index) => (
              <div key={index}>{log}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
