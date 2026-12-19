import { HERO_STATS } from '../data/content';

export default function StatsBar() {
  return (
    <section className="stats-bar" aria-label="Platform Impact Metrics">
      <div className="container stats-grid">
        {HERO_STATS.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className={`stat-value ${stat.tone}`}>{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-sublabel">{stat.sublabel}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
