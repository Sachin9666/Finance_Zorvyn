import { currency } from '../utils/format';

function DonutChart({ data }) {
  if (!data.length)
    return (
      <div className="panel">
        <div className="donut empty">
          <div className="donut__ring empty">
            <div className="donut__center">
              <p className="eyebrow">No expenses yet</p>
              <span>Add a transaction to see categories</span>
            </div>
          </div>
        </div>
      </div>
    );
  const totalPct = data.reduce((s, d) => s + d.pct, 0);
  let start = 0;
  const gradientStops = data
    .map((d, idx) => {
      const end = start + (d.pct / totalPct) * 100;
      const segment = `${d.color} ${start.toFixed(1)}% ${end.toFixed(1)}%`;
      start = end;
      return segment;
    })
    .join(', ');

  const top = data[0];

  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <p className="eyebrow">Spending breakdown</p>
          <h3>Where cash goes</h3>
        </div>
      </div>
      <div className="donut">
        <div className="donut__left">
          {top && (
            <div className="donut__tag">
              <span className="dot" style={{ background: top.color }} />
              <span className="label">Top category</span>
            </div>
          )}
          <div className="donut__ring" style={{ background: `conic-gradient(${gradientStops})` }}>
            <div className="donut__center">
              <strong>{top?.label?.slice(0, 10) || '—'}</strong>
            </div>
          </div>
        </div>
        <div className="donut__legend">
          {data.map((item) => (
            <div key={item.label} className="legend-row">
              <span className="dot" style={{ background: item.color }} />
              <div>
                <p className="label">{item.label}</p>
                <p className="muted">{currency(item.amount)}</p>
              </div>
              <span className="pct">{item.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DonutChart;
