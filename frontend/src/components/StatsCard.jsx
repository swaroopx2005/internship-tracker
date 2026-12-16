
function StatsCard({ title, value, icon, color }) {
  return (
    <div className="stats-card">
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>

      <div className={`stats-icon ${color}`}>
        {icon}
      </div>
    </div>
  );
}

export default StatsCard;
