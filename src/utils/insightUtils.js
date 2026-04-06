// Returns monthly totals: [{ month, income, expense, balance }]
export const getMonthlyTotals = (transactions) => {
  const map = {};

  transactions.forEach((t) => {
    const key = t.date.slice(0, 7); 
    if (!map[key]) map[key] = { month: key, income: 0, expense: 0 };
    if (t.type === 'income') map[key].income += t.amount;
    else map[key].expense += t.amount;
  });

  return Object.values(map)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((m) => ({
      ...m,
      balance: m.income - m.expense,
      label: new Date(m.month + '-01').toLocaleDateString('en-IN', {
        month: 'short',
        year: '2-digit',
      }),
    }));
};

// Returns { category: totalSpend }[] sorted by spend descending
export const getCategoryBreakdown = (transactions) => {
  const map = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });

  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};


export const getHighestSpendingCategory = (transactions) => {
  const breakdown = getCategoryBreakdown(transactions);
  return breakdown[0] || null;
};


export const getMonthlyComparison = (transactions) => {
  const monthly = getMonthlyTotals(transactions);
  if (monthly.length < 2) return null;

  const current = monthly[monthly.length - 1];
  const previous = monthly[monthly.length - 2];

  const change = previous.expense === 0
    ? 100
    : ((current.expense - previous.expense) / previous.expense) * 100;

  return {
    currentMonth: current,
    previousMonth: previous,
    percentChange: Math.abs(change).toFixed(1),
    direction: change >= 0 ? 'increase' : 'decrease',
  };
};


export const getSummaryTotals = (transactions) => {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((t) => {
    if (t.type === 'income') totalIncome += t.amount;
    else totalExpense += t.amount;
  });

  return {
    totalIncome,
    totalExpense,
    totalBalance: totalIncome - totalExpense,
  };
};


export const getSavingsRate = (transactions) => {
  const { totalIncome, totalExpense } = getSummaryTotals(transactions);
  if (totalIncome === 0) return 0;
  return (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1);
};
