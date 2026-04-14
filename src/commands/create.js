import path from 'node:path';
import fs from 'fs-extra';
import inquirer from 'inquirer';
import { generateProject } from '../generators/generate-project.js';
import { promptForProjectConfig } from '../prompts/project.js';
import { resolveTemplateMeta } from '../template-manager/index.js';
import { logger } from '../utils/logger.js';

export async function createCommand(commandOptions = {}) {
  const answers = await promptForProjectConfig({
    projectName: commandOptions.name,
    targetDirectory: commandOptions.targetDir,
    templateType: commandOptions.template,
    defaultsMode: Boolean(commandOptions.yes),
    skipInstall: Boolean(commandOptions.skipInstall),
    skipGit: Boolean(commandOptions.skipGit),
  });
  const targetDirectory = path.resolve(process.cwd(), answers.targetDirectory);
  const targetExists = await fs.pathExists(targetDirectory);
  const hasFiles = targetExists && (await fs.readdir(targetDirectory)).length > 0;

  if (hasFiles) {
    const shouldOverwrite = commandOptions.force
      ? true
      : (
          await inquirer.prompt([
            {
              type: 'confirm',
              name: 'shouldOverwrite',
              default: false,
              message: `目录 ${targetDirectory} 已存在且非空，是否清空后继续？`,
            },
          ])
        ).shouldOverwrite;

    if (!shouldOverwrite) {
      logger.warn('已取消创建操作。');
      return;
    }
  }

  const templateMeta = await resolveTemplateMeta(answers.templateType);
  logger.info(`已选择模板：${templateMeta.label}`);

  try {
    await generateProject({
      ...answers,
      targetDirectory,
      shouldOverwrite: hasFiles,
    });
  } catch (error) {
    logger.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
