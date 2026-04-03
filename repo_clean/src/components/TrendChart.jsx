import { currency } from '../utils/format';

function TrendChart({ data }) {
  if (!data.length) return <div className="panel">No trend data yet.</div>;

  const width = 520;
  const height = 220;
  const padding = 32;

  const balances = data.map((d) => d.balance);
  const min = Math.min(...balances);
  const max = Math.max(...balances);
  const scaleY = (v) => {
    if (max === min) return height / 2;
    return padding + ((max - v) / (max - min)) * (height - padding * 2);
  };
  const scaleX = (idx) => padding + (idx / Math.max(1, data.length - 1)) * (width - padding * 2);

  const points = data
    .map((d, idx) => `${scaleX(idx)},${scaleY(d.balance)}`)
    .join(' ');

  return (
    <div className="panel chart">
      <div className="panel__header">
        <div>
          <p className="eyebrow">Balance Trend</p>
          <h3>Momentum across months</h3>
        </div>
        <div className="legend">
          <span className="dot dot--green" /> Income
          <span className="dot dot--amber" /> Expense
        </div>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Balance over time">
        <defs>
          <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8BE0C5" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#7C9BFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke="#7C9BFF"
          strokeWidth="3"
          strokeLinejoin="round"
          points={points}
        />
        <polygon
          fill="url(#balanceGradient)"
          points={`${padding},${height} ${points} ${width - padding},${height}`}
        />
        {data.map((d, idx) => (
          <g key={d.month}>
            <circle
              cx={scaleX(idx)}
              cy={scaleY(d.balance)}
              r="4.5"
              fill="#111016"
              stroke="#7C9BFF"
              strokeWidth="2"
            />
            <text x={scaleX(idx)} y={height - 8} className="tick" textAnchor="middle">
              {new Date(`${d.month}-01`).toLocaleDateString('en-US', { month: 'short' })}
            </text>
          </g>
        ))}
      </svg>
      <div className="chart__bars">
        {data.map((d) => (
          <div key={d.month} className="bar-row">
            <span className="bar-label">{new Date(`${d.month}-01`).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}</span>
            <div className="bar-track">
              <span
                className="bar bar--green"
                style={{ width: `${Math.min(100, (d.income / (d.income + d.expense || 1)) * 100)}%` }}
              />
              <span
                className="bar bar--amber"
                style={{ width: `${Math.min(100, (d.expense / (d.income + d.expense || 1)) * 100)}%` }}
              />
            </div>
            <span className="bar-meta">{currency(d.balance)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrendChart;

