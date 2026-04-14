import { useEffect, useState } from 'react';
import { fetchDashboardStats } from '@/services/dashboard.service';
import type { DashboardMetric } from '@/types/app';

interface UseDashboardStatsResult {
  stats: DashboardMetric[];
  loading: boolean;
}

export function useDashboardStats(): UseDashboardStatsResult {
  const [stats, setStats] = useState<DashboardMetric[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      const result = await fetchDashboardStats();
      if (active) {
        setStats(result);
        setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, []);

  return { stats, loading };
}
