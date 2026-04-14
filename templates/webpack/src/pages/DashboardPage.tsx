import { MetricCard } from '@/components/common/MetricCard';
import { LoadingBlock } from '@/components/feedback/LoadingBlock';
import { useDashboardStats } from '@/hooks/useDashboardStats';

export function DashboardPage() {
  const { stats, loading } = useDashboardStats();

  if (loading) {
    return <LoadingBlock title="正在加载构建仪表盘..." />;
  }

  return (
    <section className="page-content">
      <header className="hero-panel">
        <p className="eyebrow">Build Pipeline</p>
        <h2>Webpack 模板已就绪111</h2>
        <p>
          内置开发/生产配置拆分、资源处理、按需拆包与显式别名规则，适合对构建过程有更强控制需求的项目。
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
