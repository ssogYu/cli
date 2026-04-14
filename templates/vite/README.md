# unifiying_vite

企业级 `Vite + React 19` 模板，内置以下能力：

- React 19 应用入口
- 路由分层与布局骨架
- Zustand 轻量状态管理
- Axios 请求封装
- 错误边界与异步加载态示例
- 路径别名、ESLint、Prettier、EditorConfig
- CSS、Sass/SCSS、Less 与 CSS Modules

## 适用场景

- 新项目启动
- 现代 SPA 应用
- 追求开发速度与更轻配置的企业前端项目

## 可用脚本

```bash
npm run dev
npm run build
npm run build:analyze
npm run build:profile
npm run preview
npm run lint
npm run format
```

## 快速开始

```bash
npm install
npm run dev
```

## 目录说明

```text
src
├── assets        静态资源
├── components    通用组件与反馈组件
├── config        应用常量配置
├── hooks         业务 Hooks
├── layouts       页面布局
├── pages         业务页面
├── router        路由入口
├── services      请求封装与接口层
├── store         状态管理
├── styles        全局样式与设计令牌
└── utils         通用工具
```
