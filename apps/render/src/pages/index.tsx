import React, { useEffect, useState } from 'react';
import LowcodeRenderer from '../components/LowcodeRenderer';
import { initMockData, clearMockData, listAllScenarios } from '../utils/mockData';

export default function HomePage() {
  const [scenarios, setScenarios] = useState<string[]>([]);

  useEffect(() => {
    // 初始化模拟数据
    initMockData('demo');
    // 更新场景列表
    setScenarios(listAllScenarios());
  }, []);

  const handleInitMockData = () => {
    initMockData('demo');
    setScenarios(listAllScenarios());
  };

  const handleClearData = () => {
    clearMockData('demo');
    setScenarios(listAllScenarios());
    window.location.reload(); // 重新加载页面以更新渲染器
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '2rem', color: '#1f2937' }}>
          Ada Lowcode 渲染器
        </h1>

        {/* 控制面板 */}
        <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', padding: '24px', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#374151' }}>控制面板</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
            <button
              onClick={handleInitMockData}
              style={{
                padding: '8px 16px',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              初始化模拟数据
            </button>
            <button
              onClick={handleClearData}
              style={{
                padding: '8px 16px',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              清除数据
            </button>
          </div>

          {scenarios.length > 0 && (
            <div style={{ fontSize: '14px', color: '#6b7280' }}>
              <p style={{ marginBottom: '8px' }}>现有场景: {scenarios.join(', ')}</p>
              <p style={{ fontSize: '12px', color: '#9ca3af' }}>
                提示: 打开浏览器开发者工具查看控制台输出
              </p>
            </div>
          )}
        </div>

        {/* 渲染器 */}
        <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 10px 15px rgba(0, 0, 0, 0.1)', overflow: 'hidden' }}>
          <LowcodeRenderer
            scenarioName="demo"
            className="lowcode-renderer"
          />
        </div>
      </div>
    </div>
  );
}
