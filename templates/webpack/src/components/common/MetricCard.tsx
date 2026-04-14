import styles from './MetricCard.module.css';

interface MetricCardProps {
  label: string;
  value: string;
  detail: string;
  trend: string;
}

export function MetricCard({ label, value, detail, trend }: MetricCardProps) {
  return (
    <article className={`metric-card ${styles.metricCard}`}>
      <header className={`metric-card-head ${styles.metricCardHead}`}>
        <span>{label}</span>
        <strong className={styles.metricTrend}>{trend}</strong>
      </header>
      <h3>{value}</h3>
      <p className={styles.metricDetail}>{detail}</p>
    </article>
  );
}
