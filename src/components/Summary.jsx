import { baseBalance } from '../data';
import { currency } from '../utils/format';

function Summary({ summary, role, onRole }) {
  return (
    <div className="summary">
      <div>
        <p className="eyebrow">Role</p>
        <select value={role} onChange={(e) => onRole(e.target.value)}>
          <option>Viewer</option>
          <option>Admin</option>
        </select>
      </div>
      <div className="card">
        <p className="eyebrow">Balance</p>
        <h2>{currency(summary.balance)}</h2>
        <span className="muted">Includes base cash {currency(baseBalance)}</span>
      </div>
      <div className="card">
        <p className="eyebrow">Income</p>
        <h2 className="pos">{currency(summary.income)}</h2>
        <span className="muted">Total inflow</span>
      </div>
      <div className="card">
        <p className="eyebrow">Expenses</p>
        <h2 className="neg">{currency(summary.expenses)}</h2>
        <span className="muted">Total outflow</span>
      </div>
    </div>
  );
}

export default Summary;

