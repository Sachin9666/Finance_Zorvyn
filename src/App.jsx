import { useState } from 'react';
import './App.css';
import { useFinance } from './hooks/useFinance';
import Summary from './components/Summary';
import TrendChart from './components/TrendChart';
import DonutChart from './components/DonutChart';
import Insights from './components/Insights';
import Filters from './components/Filters';
import Transactions from './components/Transactions';
import Drawer from './components/Drawer';

function App() {
  const finance = useFinance();
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleAdd = () => {
    setEditing(null);
    setDrawerOpen(true);
  };

  const handleResetFilters = () => {
    finance.setFilter({ search: '', type: 'all', sort: 'newest' });
  };

  const handleEdit = (tx) => {
    setEditing(tx);
    setDrawerOpen(true);
  };

  const handleSubmit = (payload) => {
    if (editing) {
      finance.editTransaction({ ...editing, ...payload });
    } else {
      finance.addTransaction(payload);
    }
  };

  return (
    <div className="page">
      <div className="hero">
        <div>
          <p className="eyebrow">Finance dashboard</p>
          <h1>Clarity over every dollar</h1>
          <p className="muted">Role-based controls, quick insights, and friendly data visuals in one responsive view.</p>
        </div>
        <div className="hero__badge">
          <span>Live mock data</span>
          <span>Responsive</span>
          <span>Role aware</span>
        </div>
      </div>

      <Summary summary={finance.summary} role={finance.state.role} onRole={finance.setRole} />
      <div className="grid two">
        <TrendChart data={finance.monthlyTrend} />
        <DonutChart data={finance.categoryBreakdown} />
      </div>

      <Insights summary={finance.summary} insights={finance.insights} />

      <Filters
        filters={finance.state.filters}
        role={finance.state.role}
        onChange={finance.setFilter}
        onAdd={handleAdd}
      />
      <Transactions
        rows={finance.filteredTransactions}
        role={finance.state.role}
        onEdit={handleEdit}
        onReset={handleResetFilters}
      />

      <Drawer
        open={isDrawerOpen}
        initial={editing}
        onClose={() => setDrawerOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default App;

