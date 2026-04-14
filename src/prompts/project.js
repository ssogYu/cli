import path from 'node:path';
import inquirer from 'inquirer';
import { TEMPLATE_CATALOG, TEMPLATE_CHOICES } from '../constants/templates.js';
import { validateProjectName } from '../validators/project-name.js';

const defaultFeatureOptions = {
  useTypeScript: true,
  useESLint: true,
  usePrettier: true,
  useRouter: true,
  useStateManager: true,
  initializeGit: true,
  installDependencies: true,
};

export async function promptForProjectConfig(seed = {}) {
  const initialAnswers = buildInitialAnswers(seed);
  const questions = [];

  if (!initialAnswers.projectName) {
    questions.push({
      type: 'input',
      name: 'projectName',
      message: '请输入项目名称：',
      default: 'my-enterprise-app',
      validate: validateProjectName,
    });
  }

  if (!initialAnswers.targetDirectory) {
    questions.push({
      type: 'input',
      name: 'targetDirectory',
      message: '请输入目标目录：',
      default(answers) {
        const projectName = answers.projectName ?? initialAnswers.projectName ?? 'generated-project';
        return `./${projectName}`;
      },
      filter(input) {
        return input.trim() || './generated-project';
      },
    });
  }
    console.log(TEMPLATE_CHOICES);

  if (!initialAnswers.templateType) {
    questions.push({
      type: 'select',
      name: 'templateType',
      message: '请选择模板类型：',
      choices: TEMPLATE_CHOICES,
    });
  }

  if (!seed.defaultsMode) {
    questions.push(
      {
        type: 'confirm',
        name: 'useTypeScript',
        message: '是否启用 TypeScript？',
        default: initialAnswers.useTypeScript,
      },
      {
        type: 'confirm',
        name: 'useESLint',
        message: '是否启用 ESLint？',
        default: initialAnswers.useESLint,
      },
      {
        type: 'confirm',
        name: 'usePrettier',
        message: '是否启用 Prettier？',
        default: initialAnswers.usePrettier,
      },
      {
        type: 'confirm',
        name: 'useRouter',
        message: '是否启用 Router？',
        default: initialAnswers.useRouter,
      },
      {
        type: 'confirm',
        name: 'useStateManager',
        message: '是否启用状态管理？',
        default: initialAnswers.useStateManager,
      },
      {
        type: 'confirm',
        name: 'initializeGit',
        message: '是否初始化 Git 仓库？',
        default: initialAnswers.initializeGit,
      },
      {
        type: 'confirm',
        name: 'installDependencies',
        message: '是否自动安装依赖？',
        default: initialAnswers.installDependencies,
      },
    );
  }

  const promptAnswers = questions.length > 0 ? await inquirer.prompt(questions) : {};
  const mergedAnswers = {
    ...initialAnswers,
    ...promptAnswers,
  };

  return {
    ...mergedAnswers,
    targetDirectory: path.normalize(mergedAnswers.targetDirectory),
  };
}

function buildInitialAnswers(seed) {
  const templateType =
    seed.templateType && TEMPLATE_CATALOG[seed.templateType] ? seed.templateType : undefined;

  return {
    projectName: seed.projectName || undefined,
    targetDirectory: seed.targetDirectory || undefined,
    templateType,
    useTypeScript: defaultFeatureOptions.useTypeScript,
    useESLint: defaultFeatureOptions.useESLint,
    usePrettier: defaultFeatureOptions.usePrettier,
    useRouter: defaultFeatureOptions.useRouter,
    useStateManager: defaultFeatureOptions.useStateManager,
    initializeGit: seed.skipGit ? false : defaultFeatureOptions.initializeGit,
    installDependencies: seed.skipInstall ? false : defaultFeatureOptions.installDependencies,
  };
}
