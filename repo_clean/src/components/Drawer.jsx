import { useState, useEffect } from 'react';

function Drawer({ open, onClose, onSubmit, initial }) {
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    description: '',
    category: 'Groceries',
    type: 'expense',
    amount: 0,
  });

  useEffect(() => {
    if (initial) {
      setForm(initial);
    } else {
      setForm({
        date: new Date().toISOString().slice(0, 10),
        description: '',
        category: 'Groceries',
        type: 'expense',
        amount: 0,
      });
    }
  }, [initial]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, amount: Number(form.amount) };
    onSubmit(payload);
    onClose();
  };

  return (
    <div className="drawer__backdrop" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="panel__header">
          <div>
            <p className="eyebrow">{initial ? 'Edit' : 'Add'} transaction</p>
            <h3>{initial ? initial.description : 'New activity'}</h3>
          </div>
          <button className="ghost" onClick={onClose}>
            Close
          </button>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            <span>Date</span>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </label>
          <label>
            <span>Description</span>
            <input
              type="text"
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </label>
          <label>
            <span>Category</span>
            <input
              type="text"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </label>
          <div className="form__row">
            <label>
              <span>Type</span>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </label>
            <label>
              <span>Amount</span>
              <input
                type="number"
                min="0"
                required
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
            </label>
          </div>
          <button className="primary" type="submit">
            Save transaction
          </button>
        </form>
      </div>
    </div>
  );
}

export default Drawer;

