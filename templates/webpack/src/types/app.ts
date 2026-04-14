export type ThemeMode = 'day' | 'night';
export type AppPage = 'dashboard' | 'insights';

export interface NavigationItem {
  path: string;
  name: string;
  meta: string;
}

export interface DashboardMetric {
  label: string;
  value: string;
  detail: string;
  trend: string;
}
