export const appEnv = {
  appEnv: process.env.APP_ENV ?? 'development',
  appTitle: process.env.APP_TITLE ?? 'Unifiying Vite',
  apiBaseUrl: process.env.API_BASE_URL ?? '/api',
};
