# CLI 使用指南

## 安装依赖

进入 CLI 根目录：

```bash
cd /Users/ssngyu/Desktop/my-workspace/cli/create-cli-tool
npm install
```

## 启动方式

### 方式一：本地开发执行

```bash
npm run start -- create
```

### 方式二：直接执行入口文件

```bash
node ./src/index.js create
node ./src/index.js list
```

## npm 发布后的模板来源

CLI 发布到 npm 后，不再依赖工作区根目录中的 `vite` 和 `webpack` 目录来创建项目。

实际使用时，模板来自：

- `create-cli-tool/templates/vite`
- `create-cli-tool/templates/webpack`

也就是说，用户执行 `npx unifiying create` 时，模板已经随着 npm 包安装在本地，CLI 直接从包内复制模板。

## 支持的命令

### `create`

创建项目，支持交互式与参数化两种方式。

```bash
node ./src/index.js create
```

### `init`

`create` 的别名。

```bash
node ./src/index.js init
```

### `list`

列出当前已注册模板以及模板目录是否存在。

```bash
node ./src/index.js list
```

## `create` 参数说明

- `--name <projectName>`：指定项目名称
- `--template <templateKey>`：指定模板类型，当前支持 `vite`、`webpack`
- `--target-dir <directory>`：指定输出目录
- `--yes`：使用默认特性选项，跳过功能确认
- `--force`：当目标目录非空时直接覆盖
- `--skip-install`：跳过依赖安装
- `--skip-git`：跳过 `git init`

## 典型用法

### 交互式创建

```bash
node ./src/index.js create
```

适合手动选择模板能力与初始化选项。

### 使用默认配置快速创建 Vite 项目

```bash
node ./src/index.js create \
  --name demo-vite-app \
  --template vite \
  --target-dir ./demo-vite-app \
  --yes
```

### 跳过安装和 Git 初始化

```bash
node ./src/index.js create \
  --name demo-webpack-app \
  --template webpack \
  --target-dir ./demo-webpack-app \
  --yes \
  --skip-install \
  --skip-git
```

### 强制覆盖现有目录

```bash
node ./src/index.js create \
  --name demo-overwrite \
  --template vite \
  --target-dir ./demo-overwrite \
  --yes \
  --force
```

## 交互式问题清单

当前 CLI 会询问以下内容：

- 项目名称
- 输出目录
- 模板类型
- 是否启用 TypeScript
- 是否启用 ESLint
- 是否启用 Prettier
- 是否启用 Router
- 是否启用状态管理
- 是否初始化 Git
- 是否安装依赖

## 生成后发生的事情

CLI 创建项目时会执行以下步骤：

1. 校验模板目录是否存在
2. 从包内 `templates` 目录复制模板源码到目标目录
3. 改写目标项目的 `package.json`
4. 按选项裁剪 Router、Store、ESLint、Prettier
5. 可选执行 `git init`
6. 可选执行 `npm install`

## 常见问题

### 1. 为什么有时会提示目录已存在？

如果目标目录存在且不为空，CLI 会在未使用 `--force` 时要求确认是否覆盖。

### 2. 如何查看当前有哪些模板？

执行：

```bash
node ./src/index.js list
```

### 3. 如何扩展更多模板？

请参考 [architecture.md](file:///Users/ssngyu/Desktop/my-workspace/cli/docs/architecture.md) 中的模板扩展章节。
