import { currency, dateLabel } from '../utils/format';

function Transactions({ rows, role, onEdit, onReset }) {
  if (!rows.length) {
    return (
      <div className="panel empty">
        <p className="eyebrow">No results</p>
        <p>Nothing matches the current filters. Try resetting them.</p>
        {onReset && (
          <button className="primary" onClick={onReset}>
            Reset filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="panel table">
      <div className="panel__header">
        <div>
          <p className="eyebrow">Transactions</p>
          <h3>Recent activity</h3>
        </div>
        <span className="muted">{rows.length} items</span>
      </div>
      <div className={`table__head ${role === 'Admin' ? 'with-action' : ''}`}>
        <span>Date</span>
        <span>Description</span>
        <span>Category</span>
        <span>Type</span>
        <span>Amount</span>
        {role === 'Admin' && <span>Action</span>}
      </div>
      {rows.map((t) => (
        <div key={t.id} className={`table__row ${role === 'Admin' ? 'with-action' : ''}`}>
          <span>{dateLabel(t.date)}</span>
          <span className="bold">{t.description}</span>
          <span>{t.category}</span>
          <span className={t.type === 'income' ? 'pill pill--green' : 'pill pill--amber'}>
            {t.type}
          </span>
          <span className={t.type === 'income' ? 'pos' : 'neg'}>
            {t.type === 'income' ? '+' : '-'}
            {currency(t.amount)}
          </span>
          {role === 'Admin' && (
            <button className="ghost" onClick={() => onEdit(t)}>
              Edit
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Transactions;

