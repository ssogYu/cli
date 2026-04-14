interface LoadingBlockProps {
  title?: string;
}

export function LoadingBlock({ title = '正在加载数据...' }: LoadingBlockProps) {
  return (
    <section className="status-panel">
      <div className="loading-dot" />
      <h2>{title}</h2>
      <p>该模板已经提供基础加载反馈组件，可继续接入 Skeleton 和 Suspense。</p>
    </section>
  );
}
