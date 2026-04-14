import { formatPercent } from '@/utils/format';

const insights = [
  {
    title: '代码分割',
    value: formatPercent(88.6),
    copy: '通过 runtimeChunk 与 splitChunks 平衡缓存与首屏体积。',
  },
  { title: '兼容性', value: 'Stable', copy: 'Babel 配置适合继续扩展浏览器兼容与 polyfill 策略。' },
  { title: '扩展性', value: 'High', copy: '适合继续叠加多入口、微前端、DLL 或复杂资源构建方案。' },
];

export function InsightsPage() {
  return (
    <section className="page-content">
      <header className="hero-panel compact">
        <p className="eyebrow">Optimization Notes</p>
        <h2>构建链路可继续演进</h2>
        <p>你可以在当前模板上快速接入更复杂的构建约束，而无需重写项目骨架。</p>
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
