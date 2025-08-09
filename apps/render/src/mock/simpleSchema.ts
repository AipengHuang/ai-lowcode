import { ProjectSchema, PackageInfo } from '../types';

// 简化的测试 Schema，使用基础 HTML 元素
export const simpleProjectSchema: ProjectSchema = {
  componentsMap: [
    {
      componentName: 'Page',
      package: 'react',
      destructuring: false,
      exportName: 'Page'
    },
    {
      componentName: 'Button',
      package: '@alifd/next',
      destructuring: true,
      exportName: 'Button'
    },
    {
      componentName: 'div',
      package: 'react',
      destructuring: false,
      exportName: 'div'
    },
    {
      componentName: 'h1',
      package: 'react',
      destructuring: false,
      exportName: 'h1'
    },
    {
      componentName: 'p',
      package: 'react',
      destructuring: false,
      exportName: 'p'
    },
    {
      componentName: 'button',
      package: 'react',
      destructuring: false,
      exportName: 'button'
    }
  ],
  componentsTree: [
    {
      componentName: 'Page',
      id: 'root',
      props: {
        style: {
          padding: '20px',
          minHeight: '100vh',
          backgroundColor: '#f5f5f5'
        }
      },
      children: [
        {
          componentName: 'div',
          id: 'container',
          props: {
            style: {
              maxWidth: '600px',
              margin: '0 auto',
              backgroundColor: 'white',
              padding: '24px',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }
          },
          children: [
            {
              componentName: 'h1',
              id: 'title',
              props: {
                style: {
                  color: '#333',
                  marginBottom: '16px'
                }
              },
              children: 'Lowcode 渲染器测试成功！'
            },
            {
              componentName: 'p',
              id: 'description',
              props: {
                style: {
                  color: '#666',
                  lineHeight: '1.6',
                  marginBottom: '20px'
                }
              },
              children: '这是一个简化的测试页面，使用基础 HTML 元素渲染。'
            },
            {
              componentName: 'Button',
              id: 'test-button',
              props: {
                type: 'primary',
                children: '测试按钮',
                style: {
                  marginRight: '12px'
                }
              }
            },
            {
              componentName: 'button',
              id: 'html-button',
              props: {
                style: {
                  padding: '8px 16px',
                  backgroundColor: '#1890ff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }
              },
              children: 'HTML 按钮'
            }
          ]
        }
      ]
    }
  ],
  i18n: {
    'zh-CN': {
      'test.title': '测试成功'
    }
  },
  dataSource: {},
  version: '1.0.0'
};

// 简化的包配置 - 暂时不加载外部资源
export const simplePackages: PackageInfo[] = [];