# 模板开发指南

## 模板目标

当前 CLI 包内提供两套模板：

- `create-cli-tool/templates/vite`：面向现代前端应用，强调开发体验与轻量配置
- `create-cli-tool/templates/webpack`：面向需要强构建控制能力的项目，强调显式构建链路

两套模板保持相近的业务目录结构，目的是：

- 降低 CLI 模板裁剪复杂度
- 降低团队在不同构建体系间切换的认知成本
- 让新增模板时可以复用现有约定

## 统一目录职责

### `src/assets`

放置图片、图标、品牌资源等静态资产。

### `src/components`

放置可复用组件，建议继续区分：

- `common`：通用展示组件
- `feedback`：加载、错误、空状态等反馈组件

### `src/config`

放置应用级配置，例如：

- 导航配置
- 环境配置
- 常量配置

### `src/hooks`

放置复用型业务 hooks，例如异步数据请求 hook、表单 hook、分页 hook。

### `src/layouts`

放置应用布局组件，如后台壳布局、门户布局、多栏布局。

### `src/pages`

放置页面级组件，每个页面尽量只负责组合模块，不堆积过多细节逻辑。

### `src/router`

放置路由注册入口和路由拆分逻辑。

### `src/services`

放置接口层与请求封装：

- `http.js`：通用请求实例
- `http.ts`：通用请求实例
- `*.service.ts`：业务接口封装

### `src/store`

放置状态管理逻辑。当前模板使用 `Zustand`，适合中小型和中等复杂度项目。

### `src/styles`

放置设计令牌与全局样式：

- `tokens.css`：主题变量
- `index.css`：全局布局与基础样式

### `src/utils`

放置与框架无关的纯函数工具。

## Vite 模板说明

Vite 模板入口：

- [main.tsx](file:///Users/ssngyu/Desktop/my-workspace/cli/create-cli-tool/templates/vite/src/main.tsx)
- [vite.config.ts](file:///Users/ssngyu/Desktop/my-workspace/cli/create-cli-tool/templates/vite/vite.config.ts)

适用场景：

- 新项目起步
- 中后台 SPA
- 需要快速启动、快速热更新的项目

当前内置能力：

- React 19
- React Router
- Zustand
- Axios
- ESLint + Prettier
- 别名 `@`
- CSS、Sass/SCSS、Less、CSS Modules

## Webpack 模板说明

Webpack 模板入口：

- [main.tsx](file:///Users/ssngyu/Desktop/my-workspace/cli/create-cli-tool/templates/webpack/src/main.tsx)
- [webpack.common.js](file:///Users/ssngyu/Desktop/my-workspace/cli/create-cli-tool/templates/webpack/config/webpack.common.js)
- [webpack.dev.js](file:///Users/ssngyu/Desktop/my-workspace/cli/create-cli-tool/templates/webpack/config/webpack.dev.js)
- [webpack.prod.js](file:///Users/ssngyu/Desktop/my-workspace/cli/create-cli-tool/templates/webpack/config/webpack.prod.js)

适用场景：

- 需要细粒度构建控制的项目
- 老项目逐步升级
- 需要更复杂资源策略和拆包策略的项目

当前内置能力：

- Webpack 5
- Babel
- CSS/Sass 处理
- Less 与 CSS Modules
- Html 模板
- 资源模块
- 生产构建拆包

## 模板维护建议

### 1. 保持目录结构一致

如果两套模板都需要同样的业务能力，尽量维持相同的目录职责。

### 2. 优先修改模板源，不要只修改生成产物

真实维护时应优先更新：

- `create-cli-tool/templates/vite`
- `create-cli-tool/templates/webpack`
- `create-cli-tool`

而不是只改某次生成出来的目标项目。

### 3. 新增能力时同步考虑 CLI 裁剪逻辑

例如新增：

- 国际化
- 权限
- 埋点
- 测试

则需要同时评估：

- 模板目录如何放置
- `package.json` 如何增减依赖
- CLI 是否需要加入新开关

## 推荐演进路线

### 第一阶段

继续补齐非交互参数：

- `--router / --no-router`
- `--store / --no-store`
- `--typescript / --no-typescript`

### 第二阶段

为模板增加：

- 单元测试
- 环境变量分层
- API Mock
- 提交规范

### 第三阶段

为 CLI 增加：

- 模板版本管理
- 模板远程源
- 发布与升级策略
