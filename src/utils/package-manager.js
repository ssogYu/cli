export function detectPackageManager() {
  const userAgent = process.env.npm_config_user_agent ?? '';

  if (userAgent.startsWith('pnpm')) {
    return { name: 'pnpm', installArgs: ['install'] };
  }

  if (userAgent.startsWith('yarn')) {
    return { name: 'yarn', installArgs: ['install'] };
  }

  return { name: 'npm', installArgs: ['install'] };
}
