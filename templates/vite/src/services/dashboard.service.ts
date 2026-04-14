import { httpClient } from '@/services/http';
import type { DashboardMetric } from '@/types/app';

const fallbackStats: DashboardMetric[] = [
  { label: '活跃项目', value: '128', detail: '本周新增 12 个需求分支', trend: '+12%' },
  { label: '自动化任务', value: '342', detail: '部署与巡检任务全部纳管', trend: '+18%' },
  { label: '接口健康度', value: '99.95%', detail: '过去 30 天错误率持续下降', trend: '+0.4%' },
];

export async function fetchDashboardStats(): Promise<DashboardMetric[]> {
  try {
    return (await httpClient.get('/dashboard/stats')) as DashboardMetric[];
  } catch {
    return fallbackStats;
  }
}
