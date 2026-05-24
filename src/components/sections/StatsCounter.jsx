import stats from '../../constants/stats.js';
import useCounterAnimation from '../../hooks/useCounterAnimation.js';
import { formatStat } from '../../utils/formatters.js';

function StatItem({ stat }) {
  const { ref, value } = useCounterAnimation(stat.value);

  return (
    <article className="stat-item" ref={ref}>
      <strong>{formatStat(value, stat.suffix)}</strong>
      <h3>{stat.label}</h3>
      <p>{stat.description}</p>
    </article>
  );
}

export default function StatsCounter() {
  return (
    <section className="stats-section">
      <div className="section-shell stats-grid">
        {stats.map((stat) => (
          <StatItem key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  );
}
