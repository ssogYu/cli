interface LoadingBlockProps {
  title?: string;
}

export function LoadingBlock({ title = '正在加载数据...' }: LoadingBlockProps) {
  return (
    <section className="status-panel">
      <div className="loading-dot" />
      <h2>{title}</h2>
      <p>模板中已预留异步加载占位样式和组件。</p>
    </section>
  );
}
