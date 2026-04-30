export default function Stats({ total, passed, avgScore }) {
  return (
    <div className="sb-panel sb-stats">
      <div className="sb-stat">
        <div className="sb-stat-label">Total</div>
        <div className="sb-stat-value">{total}</div>
      </div>

      <div className="sb-stat">
        <div className="sb-stat-label">Passed</div>
        <div className="sb-stat-value">{passed}</div>
      </div>

      <div className="sb-stat">
        <div className="sb-stat-label">Avg Score</div>
        <div className="sb-stat-value">{avgScore}</div>
      </div>
    </div>
  );
}