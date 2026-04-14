import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(currentDirectory, '..', '..');
const bundledTemplatesRoot = path.resolve(packageRoot, 'templates');

export const TEMPLATE_REGISTRY = [
  {
    key: 'vite',
    label: 'Vite + React 19',
    description: 'Vite + React 19模版',
    tags: ['react19', 'vite',],
    sourceDirectory: path.resolve(bundledTemplatesRoot, 'vite'),
  },
  {
    key: 'webpack',
    label: 'Webpack + React 19',
    description: 'Webpack + React 19模版',
    tags: ['react19', 'webpack5'],
    sourceDirectory: path.resolve(bundledTemplatesRoot, 'webpack'),
  },
];

export const TEMPLATE_CATALOG = Object.fromEntries(
  TEMPLATE_REGISTRY.map((template) => [template.key, template]),
);

export const TEMPLATE_CHOICES = Object.values(TEMPLATE_CATALOG).map((template) => ({
  name: template.label,
  value: template.key,
}));

export const COPY_IGNORE_NAMES = new Set([
  'node_modules',
  'dist',
  'build',
  '.git',
  '.DS_Store',
  'package-lock.json',
  'pnpm-lock.yaml',
  'yarn.lock',
]);
