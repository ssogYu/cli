# unifiying_cli_tool

企业级客户端脚手架入口，用于通过命令行交互生成 `Vite + React 19` 或 `Webpack + React 19` 模板项目。

## 功能概览

- 交互式选择模板类型、目录、TypeScript、ESLint、Prettier、Router、状态管理等能力
- 基于包内 `templates` 目录复制模板，发布到 npm 后无需再联网下载模板
- 自动裁剪不需要的依赖与配置文件
- 可选自动安装依赖与 Git 初始化
- 支持 `list` 查看当前已注册模板
- 支持 `--name`、`--template`、`--target-dir`、`--yes`、`--force` 等命令参数

## 相关文档

- 工作区总览：[README.md](file:///Users/ssngyu/Desktop/my-workspace/cli/README.md)
- CLI 使用指南：[cli-guide.md](file:///Users/ssngyu/Desktop/my-workspace/cli/docs/cli-guide.md)
- 架构说明：[architecture.md](file:///Users/ssngyu/Desktop/my-workspace/cli/docs/architecture.md)

## 本地开发

```bash
npm install
npm run start -- create
```

## npm 发布模式

CLI 发布到 npm 时，会将以下内容一并打包：

- `bin`
- `src`
- `templates`
- `README.md`
- `LICENSE`

也就是说，用户执行 `npx unifiying create` 时，模板已经随着 npm 包安装到本地，CLI 只需要直接复制包内模板，而不依赖额外的 Git 下载或远程拉取。

## 命令示例

```bash
unifiying create
unifiying init
unifiying list
unifiying create --name demo-app --template vite --target-dir ./demo-app --yes --skip-git
unifiying --help
unifiying --version
```

## 命令说明

### `create`

用于创建项目，支持交互式与半自动化两种方式。

可用参数：

- `--name <projectName>`：预填项目名称
- `--template <templateKey>`：预选模板，支持 `vite`、`webpack`
- `--target-dir <directory>`：指定输出目录
- `--yes`：使用默认功能选项，跳过功能确认问答
- `--force`：目标目录非空时直接覆盖
- `--skip-install`：跳过依赖安装
- `--skip-git`：跳过 Git 初始化

### `list`

输出当前模板注册表与可用状态，便于后续继续扩展 Vue、Electron、Monorepo 等模板。
