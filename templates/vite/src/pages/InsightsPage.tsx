import { formatPercent } from '@/utils/format';

const insights = [
  { title: '构建性能', value: formatPercent(92.4), copy: '通过按路由拆分与缓存策略提升首屏性能。' },
  { title: '工程一致性', value: 'A+', copy: '统一别名、样式变量和服务层约定，降低协作成本。' },
  { title: '扩展能力', value: 'High', copy: '可在现有目录下继续拓展权限、监控、国际化与测试体系。' },
];

export function InsightsPage() {
  return (
    <section className="page-content">
      <header className="hero-panel compact">
        <p className="eyebrow">Engineering Insights</p>
        <h2>可维护与可扩展并重</h2>
        <p>模板并非只解决启动问题，而是预留了真实业务工程所需的基础设施落点。</p>
      </header>

      <div className="insight-list">
        {insights.map((item) => (
          <article key={item.title} className="insight-item">
            <strong>{item.value}</strong>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
