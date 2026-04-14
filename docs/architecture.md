# 架构设计说明

## 总体目标

本工作区交付一套企业级客户端脚手架体系，核心内容如下：

- `create-cli-tool`：负责交互、模板选择、模板复制、特性裁剪与项目初始化
- `create-cli-tool/templates/vite`：基于 `Vite + React 19` 的包内模板
- `create-cli-tool/templates/webpack`：基于 `Webpack 5 + React 19` 的包内模板

这 3 个交付物的关系是：

1. CLI 作为统一入口
2. `create-cli-tool/templates` 作为实际分发模板源
3. CLI 根据用户选择复制模板并做二次裁剪

## 架构关系

```text
用户执行命令
   |
   v
create-cli-tool
   |
   +--> prompts：收集项目参数
   |
   +--> template-manager：校验模板是否存在
   |
   +--> generators：复制模板、改写 package.json、裁剪可选能力
   |
   +--> utils：日志、文件处理、命令执行、包管理器识别
   |
   +--> templates：包内模板资源
   |
   +--> 输出目标项目
          |
          +--> 基于包内 vite 模板生成
          |
          +--> 基于包内 webpack 模板生成
```

## CLI 核心分层

### 1. 入口层

入口文件位于 `create-cli-tool/src/index.js`，负责：

- 注册 `create/init` 命令
- 注册 `list` 命令
- 解析命令参数
- 在无参数执行时默认进入创建流程

### 2. 命令层

命令层位于 `create-cli-tool/src/commands`，负责：

- 接收 commander 参数
- 组织 prompts 与 generator 的调用顺序
- 处理目录覆盖确认逻辑

### 3. 提示层

提示层位于 `create-cli-tool/src/prompts`，负责：

- 收集项目名、模板类型和目标目录
- 收集 TypeScript、Router、状态管理等开关
- 支持“默认模式”和“预填参数”

### 4. 模板管理层

模板管理层位于 `create-cli-tool/src/constants` 与 `create-cli-tool/src/template-manager`，负责：

- 维护模板注册表
- 输出模板列表
- 校验模板源目录是否存在

### 5. 生成层

生成层位于 `create-cli-tool/src/generators/generate-project.js`，负责：

- 复制模板目录
- 改写 `package.json`
- 改写 `README`
- 根据用户选择移除 Router、Store、ESLint、Prettier 等能力
- 按需执行 `git init` 和依赖安装

## 模板工程设计

两个模板都遵循相似的业务结构，保证 CLI 在复制和裁剪时逻辑稳定：

- `src/components`：通用组件与反馈组件
- `src/pages`：业务页面
- `src/router`：路由定义
- `src/layouts`：应用布局
- `src/services`：请求封装和服务层
- `src/store`：状态管理
- `src/hooks`：业务 hooks
- `src/config`：应用常量与环境配置
- `src/styles`：样式令牌与全局样式
- `src/utils`：通用工具

## 模板裁剪策略

当前 CLI 已支持以下裁剪：

- 关闭 Router：删除 `router` 和 `layouts`，并改写应用入口
- 关闭状态管理：删除 `store`，并改写布局或应用入口
- 关闭 ESLint：删除 `eslint.config.mjs` 并清理依赖与脚本
- 关闭 Prettier：删除 Prettier 配置并清理依赖与脚本
- 跳过安装/跳过 Git：通过命令参数控制后处理步骤

## 后续扩展建议

### 新增模板

如果需要新增 `Vue`、`Electron`、`SSR` 或 `Monorepo` 模板，可按以下方式扩展：

1. 新建模板源目录
2. 在 `create-cli-tool/src/constants/templates.js` 中注册模板
3. 将模板同步到 `create-cli-tool/templates`
4. 保持目录职责统一，减少生成逻辑分支
5. 如有额外裁剪需求，可在 `generate-project.js` 中增加后处理函数

### 增强自动化能力

可继续增加以下能力：

- `--typescript / --no-typescript`
- `--router / --no-router`
- `--store / --no-store`
- `--eslint / --no-eslint`
- `--prettier / --no-prettier`
- 模板版本号与变更日志
- 远程模板源与本地模板源切换

## 当前适用场景

- 企业中后台项目初始化
- 统一前端团队工程规范
- 内部前端基座项目
- 需要同时维护 Vite 与 Webpack 两套起始模板的团队
