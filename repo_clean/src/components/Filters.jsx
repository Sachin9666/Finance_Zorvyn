function Filters({ filters, onChange, role, onAdd }) {
  return (
    <div className="panel filters">
      <div className="filters__left">
        <input
          type="search"
          aria-label="Search transactions"
          placeholder="Search description or category"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
        />
        <select value={filters.type} onChange={(e) => onChange({ type: e.target.value })}>
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={filters.sort} onChange={(e) => onChange({ sort: e.target.value })}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="high">Amount high ? low</option>
          <option value="low">Amount low ? high</option>
        </select>
      </div>
      <button className="primary" disabled={role === 'Viewer'} onClick={onAdd}>
        + Add transaction
      </button>
    </div>
  );
}

export default Filters;

