import { useApp } from '../context/AppContext';
import InsightCard from '../components/insights/InsightCard';
import Card from '../components/ui/Card';
import { formatCurrency } from '../utils/formatters';
import {
  getHighestSpendingCategory,
  getMonthlyComparison,
  getCategoryBreakdown,
  getSummaryTotals,
  getSavingsRate,
} from '../utils/insightUtils';
import { CATEGORY_COLORS } from '../data/mockData';
import {
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Target,
  BarChart3,
  Flame,
} from 'lucide-react';
import EmptyState from '../components/EmptyState';

export default function Insights() {
  const { transactions } = useApp();

  if (!transactions.length) {
    return <EmptyState title="No data yet" message="Add some transactions to see your insights." icon={BarChart3} />;
  }

  const topCategory   = getHighestSpendingCategory(transactions);
  const comparison    = getMonthlyComparison(transactions);
  const breakdown     = getCategoryBreakdown(transactions);
  const totals        = getSummaryTotals(transactions);
  const savingsRate   = getSavingsRate(transactions);
  const totalExpenses = totals.totalExpense;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Insights</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Understand your financial patterns.</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Highest Spending Category */}
        {topCategory && (
          <InsightCard
            icon={Flame}
            label="Highest Spending"
            value={topCategory.name}
            sub={`${formatCurrency(topCategory.value)} total spent`}
            color="red"
          />
        )}

        {/* Monthly comparison */}
        {comparison && (
          <InsightCard
            icon={comparison.direction === 'increase' ? TrendingUp : TrendingDown}
            label="Monthly Expenses"
            value={`${comparison.percentChange}%`}
            sub={`${comparison.direction === 'increase' ? 'More' : 'Less'} than last month`}
            color={comparison.direction === 'increase' ? 'red' : 'emerald'}
            trend={comparison.direction === 'increase' ? 'up' : 'down'}
          />
        )}

        {/* Savings Rate */}
        <InsightCard
          icon={PiggyBank}
          label="Savings Rate"
          value={`${savingsRate}%`}
          sub={`${formatCurrency(totals.totalBalance)} saved overall`}
          color="emerald"
        />

        {/* Net Balance */}
        <InsightCard
          icon={Target}
          label="Net Balance"
          value={formatCurrency(totals.totalBalance)}
          sub={`Income ${formatCurrency(totals.totalIncome)} • Exp ${formatCurrency(totals.totalExpense)}`}
          color="brand"
        />

        {/* Avg monthly expense */}
        {comparison && (
          <InsightCard
            icon={BarChart3}
            label="This Month's Spend"
            value={formatCurrency(comparison.currentMonth.expense)}
            sub={`vs ${formatCurrency(comparison.previousMonth.expense)} last month`}
            color="amber"
          />
        )}

        {/* Total income */}
        <InsightCard
          icon={TrendingUp}
          label="Total Income"
          value={formatCurrency(totals.totalIncome)}
          sub="Across all months"
          color="emerald"
        />
      </div>

      {/* Category Breakdown */}
      <Card>
        <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-1">
          Spending Breakdown by Category
        </h2>
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-5">Total expenses only</p>

        <div className="space-y-3">
          {breakdown.map((cat) => {
            const pct = totalExpenses > 0 ? ((cat.value / totalExpenses) * 100).toFixed(1) : 0;
            const barColor = CATEGORY_COLORS[cat.name] || '#6b7280';
            return (
              <div key={cat.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ background: barColor }}
                    />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{cat.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      {formatCurrency(cat.value)}
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500 w-10 text-right">{pct}%</span>
                  </div>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, background: barColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Monthly comparison detail */}
      {comparison && (
        <Card>
          <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-4">
            Month-over-Month Comparison
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { label: 'Previous Month', data: comparison.previousMonth },
              { label: 'Current Month',  data: comparison.currentMonth  },
            ].map(({ label, data }) => (
              <div key={label} className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-3">{label}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Income</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">{formatCurrency(data.income)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Expenses</span>
                    <span className="font-semibold text-red-500 dark:text-red-400">{formatCurrency(data.expense)}</span>
                  </div>
                  <div className="flex justify-between text-sm border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
                    <span className="text-gray-500 dark:text-gray-400">Net</span>
                    <span className={`font-bold ${data.balance >= 0 ? 'text-brand-600 dark:text-brand-400' : 'text-red-500'}`}>
                      {formatCurrency(data.balance)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
