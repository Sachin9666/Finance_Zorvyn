import { currency } from '../utils/format';

function Insights({ summary, insights }) {
  return (
    <div className="panel insights">
      <div className="insight">
        <p className="eyebrow">Savings rate</p>
        <h3>{summary.rate}%</h3>
        <p className="muted">Income kept after expenses.</p>
      </div>
      <div className="insight">
        <p className="eyebrow">Highest spending</p>
        <h3>{insights.highestCategory?.label || '—'}</h3>
        <p className="muted">{insights.highestCategory ? currency(insights.highestCategory.amount) : 'No expenses yet'}</p>
      </div>
      <div className="insight">
        <p className="eyebrow">Month-over-month</p>
        <h3 className={insights.monthOverMonth >= 0 ? 'pos' : 'neg'}>
          {insights.monthOverMonth >= 0 ? '+' : ''}
          {insights.monthOverMonth}%
        </h3>
        <p className="muted">Balance change vs previous month.</p>
      </div>
      <div className="insight">
        <p className="eyebrow">Busiest day</p>
        <h3>{insights.topDay?.label || '—'}</h3>
        <p className="muted">{insights.topDay ? currency(insights.topDay.value) : 'No transactions yet'}</p>
      </div>
    </div>
  );
}

export default Insights;

