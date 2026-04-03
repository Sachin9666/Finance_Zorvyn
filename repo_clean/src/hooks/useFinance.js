import { useMemo, useReducer } from 'react';
import { baseBalance, initialTransactions } from '../data';

const reducer = (state, action) => {
  switch (action.type) {
    case 'role':
      return { ...state, role: action.role };
    case 'filter':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'add':
      return { ...state, transactions: [action.transaction, ...state.transactions] };
    case 'edit':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.transaction.id ? action.transaction : t
        ),
      };
    default:
      return state;
  }
};

const initialState = {
  transactions: initialTransactions,
  role: 'Admin', // start in Admin so add/edit is enabled out of the box
  filters: {
    search: '',
    type: 'all',
    sort: 'newest',
  },
};

const gradientPalette = ['#8BE0C5', '#FFD166', '#7C9BFF', '#F49CB0', '#66E2FF'];

export function useFinance() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const filteredTransactions = useMemo(() => {
    const { search, type, sort } = state.filters;
    const term = search.trim().toLowerCase();

    let list = [...state.transactions];

    if (type !== 'all') list = list.filter((t) => t.type === type);

    if (term) {
      list = list.filter(
        (t) =>
          t.description.toLowerCase().includes(term) ||
          t.category.toLowerCase().includes(term)
      );
    }

    const sorters = {
      newest: (a, b) => new Date(b.date) - new Date(a.date),
      oldest: (a, b) => new Date(a.date) - new Date(b.date),
      high: (a, b) => b.amount - a.amount,
      low: (a, b) => a.amount - b.amount,
    };

    list.sort(sorters[sort]);
    return list;
  }, [state.transactions, state.filters]);

  const summary = useMemo(() => {
    const income = state.transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = state.transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = baseBalance + income - expenses;
    const rate = income ? Math.max(0, Math.round(((income - expenses) / income) * 100)) : 0;
    return { income, expenses, balance, rate };
  }, [state.transactions]);

  const monthlyTrend = useMemo(() => {
    const buckets = state.transactions.reduce((acc, t) => {
      const monthKey = t.date.slice(0, 7); // YYYY-MM
      if (!acc[monthKey]) acc[monthKey] = { income: 0, expense: 0 };
      acc[monthKey][t.type] += t.amount;
      return acc;
    }, {});

    const sortedMonths = Object.keys(buckets).sort();
    let running = baseBalance;

    return sortedMonths.map((month) => {
      const { income, expense } = buckets[month];
      running += income - expense;
      return {
        month,
        income,
        expense,
        balance: running,
      };
    });
  }, [state.transactions]);

  const categoryBreakdown = useMemo(() => {
    const totals = state.transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t, idx) => {
        acc[t.category] = acc[t.category] || { amount: 0, color: gradientPalette[idx % gradientPalette.length] };
        acc[t.category].amount += t.amount;
        return acc;
      }, {});
    const entries = Object.entries(totals).map(([label, data]) => ({ label, ...data }));
    const grand = entries.reduce((s, e) => s + e.amount, 0) || 1;
    return entries.map((e) => ({ ...e, pct: Math.round((e.amount / grand) * 100) }));
  }, [state.transactions]);

  const insights = useMemo(() => {
    const highest = categoryBreakdown.sort((a, b) => b.amount - a.amount)[0];
    const lastTwoMonths = monthlyTrend.slice(-2);
    const monthOverMonth =
      lastTwoMonths.length === 2
        ? ((lastTwoMonths[1].balance - lastTwoMonths[0].balance) /
            Math.max(1, lastTwoMonths[0].balance)) * 100
        : 0;
    const busiestDay = state.transactions.reduce((acc, t) => {
      const day = new Date(t.date).toLocaleDateString('en-US', { weekday: 'long' });
      acc[day] = (acc[day] || 0) + t.amount;
      return acc;
    }, {});
    const topDay = Object.entries(busiestDay).sort((a, b) => b[1] - a[1])[0];

    return {
      highestCategory: highest,
      monthOverMonth: Math.round(monthOverMonth),
      topDay: topDay ? { label: topDay[0], value: topDay[1] } : null,
    };
  }, [categoryBreakdown, monthlyTrend, state.transactions]);

  const addTransaction = (payload) => {
    const transaction = { ...payload, id: crypto.randomUUID() };
    dispatch({ type: 'add', transaction });
  };

  const editTransaction = (payload) => dispatch({ type: 'edit', transaction: payload });

  return {
    state,
    filteredTransactions,
    summary,
    monthlyTrend,
    categoryBreakdown,
    insights,
    setRole: (role) => dispatch({ type: 'role', role }),
    setFilter: (payload) => dispatch({ type: 'filter', payload }),
    addTransaction,
    editTransaction,
  };
}

