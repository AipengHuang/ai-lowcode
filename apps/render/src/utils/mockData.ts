import { simpleProjectSchema, simplePackages } from '../mock/simpleSchema';

// 初始化模拟数据到 localStorage
export const initMockData = (scenarioName: string = 'demo'): void => {
  const projectSchemaKey = `${scenarioName}:projectSchema`;
  const packagesKey = `${scenarioName}:packages`;
  const localeKey = `${scenarioName}:previewLocale`;

  // 只在没有数据时初始化，避免覆盖现有数据
  if (!localStorage.getItem(projectSchemaKey)) {
    localStorage.setItem(projectSchemaKey, JSON.stringify(simpleProjectSchema));
    console.log('✅ 已初始化模拟 Schema 数据');
  }

  if (!localStorage.getItem(packagesKey)) {
    localStorage.setItem(packagesKey, JSON.stringify(simplePackages));
    console.log('✅ 已初始化模拟包数据');
  }

  if (!localStorage.getItem(localeKey)) {
    localStorage.setItem(localeKey, 'zh-CN');
    console.log('✅ 已初始化语言设置');
  }
};

// 清除指定场景的数据
export const clearMockData = (scenarioName: string = 'demo'): void => {
  const keys = [
    `${scenarioName}:projectSchema`,
    `${scenarioName}:packages`,
    `${scenarioName}:previewLocale`
  ];

  keys.forEach(key => {
    localStorage.removeItem(key);
  });

  console.log(`🗑️ 已清除场景 "${scenarioName}" 的所有数据`);
};

// 列出所有场景数据
export const listAllScenarios = (): string[] => {
  const scenarios = new Set<string>();
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.includes(':')) {
      const scenarioName = key.split(':')[0];
      scenarios.add(scenarioName);
    }
  }

  return Array.from(scenarios);
};