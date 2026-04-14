import { MetricCard } from '@/components/common/MetricCard';
import { LoadingBlock } from '@/components/feedback/LoadingBlock';
import { useDashboardStats } from '@/hooks/useDashboardStats';

export function DashboardPage() {
  const { stats, loading } = useDashboardStats();

  if (loading) {
    return <LoadingBlock title="正在加载仪表盘..." />;
  }

  return (
    <section className="page-content">
      <header className="hero-panel">
        <p className="eyebrow">Project Brief</p>
        <h2>企业级模板就绪</h2>
        <p>
          已预置路由、状态管理、服务层、设计令牌和页面结构，可直接扩展为业务后台、门户或数据中台。
        </p>
      </header>

      <section className="metrics-grid">
        {stats.map((item) => (
          <MetricCard key={item.label} {...item} />
        ))}
      </section>
    </section>
  );
}
