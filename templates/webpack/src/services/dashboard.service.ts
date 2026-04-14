import { httpClient } from '@/services/http';
import type { DashboardMetric } from '@/types/app';

const fallbackStats: DashboardMetric[] = [
  { label: '拆包命中率', value: '87%', detail: '核心依赖已拆分到独立 vendor chunk', trend: '+11%' },
  { label: '静态资源', value: '146', detail: '统一通过资源模块管理，减少 loader 复杂度', trend: '+8%' },
  { label: '发布稳定性', value: '99.9%', detail: '生产构建支持 source map 与缓存策略', trend: '+0.3%' },
];

export async function fetchDashboardStats(): Promise<DashboardMetric[]> {
  try {
    return (await httpClient.get('/dashboard/stats')) as DashboardMetric[];
  } catch {
    return fallbackStats;
  }
}
