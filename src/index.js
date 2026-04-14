import { Command } from 'commander';
import { createCommand } from './commands/create.js';
import { listCommand } from './commands/list.js';

const program = new Command();

program
  .name('unifiying')
  .description('企业级客户端模板脚手架')
  .version('1.0.0')

// 注册crate命令
program
  .command('create')
  .alias('init')
  .description('通过交互式问答创建项目')
  .option('-n, --name <projectName>', '指定项目名称')
  .option('-t, --template <templateKey>', '指定模板类型：vite 或 webpack')
  .option('-d, --target-dir <directory>', '指定输出目录')
  .option('-y, --yes', '使用默认配置跳过功能确认')
  .option('-f, --force', '目标目录非空时直接覆盖')
  .option('--skip-install', '跳过依赖安装')
  .option('--skip-git', '跳过 Git 初始化')
  .action(createCommand);

  // 注册list命令
program.command('list').description('查看当前可用模板').action(listCommand);

if (process.argv.length <= 2) {
  createCommand().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
} else {
  program.parse(process.argv);
}
