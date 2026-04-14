import validateNpmPackageName from 'validate-npm-package-name';

export function validateProjectName(input) {
  const value = input.trim();
  const result = validateNpmPackageName(value);

  if (!value) {
    return '项目名称不能为空';
  }

  if (result.validForNewPackages) {
    return true;
  }

  return [...(result.errors ?? []), ...(result.warnings ?? [])].join('；') || '项目名称不合法';
}
