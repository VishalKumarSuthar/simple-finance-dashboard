import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import BalanceTrendChart from '../components/charts/BalanceTrendChart';
import SpendingPieChart from '../components/charts/SpendingPieChart';
import Badge from '../components/ui/Badge';
import { formatCurrency, formatDate } from '../utils/formatters';
import { getSummaryTotals } from '../utils/insightUtils';
import { Wallet, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const summaryConfig = [
  {
    key: 'totalBalance',
    label: 'Total Balance',
    icon: Wallet,
    color: 'brand',
    iconClass: 'bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400',
    valClass: 'text-gray-900 dark:text-white',
  },
  {
    key: 'totalIncome',
    label: 'Total Income',
    icon: TrendingUp,
    color: 'emerald',
    iconClass: 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400',
    valClass: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    key: 'totalExpense',
    label: 'Total Expenses',
    icon: TrendingDown,
    color: 'red',
    iconClass: 'bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400',
    valClass: 'text-red-600 dark:text-red-400',
  },
];

export default function Dashboard() {
  const { transactions } = useApp();
  const totals = getSummaryTotals(transactions);
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Welcome back! Here's your financial overview.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {summaryConfig.map(({ key, label, icon: Icon, iconClass, valClass }) => (
          <Card key={key} hover className="animate-slide-up">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${iconClass}`}>
                <Icon size={22} />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{label}</p>
                <p className={`text-2xl font-bold mt-0.5 ${valClass}`}>
                  {formatCurrency(totals[key])}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <Card className="lg:col-span-3">
          <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-4">
            Monthly Trend
          </h2>
          <BalanceTrendChart />
        </Card>
        <Card className="lg:col-span-2">
          <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-4">
            Spending by Category
          </h2>
          <SpendingPieChart />
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100">
            Recent Transactions
          </h2>
          <Link
            to="/transactions"
            className="text-sm text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 font-medium"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="text-sm text-gray-400 dark:text-gray-600 py-6 text-center">No transactions yet.</p>
        ) : (
          <div className="space-y-0">
            {recent.map((tx, i) => (
              <div
                key={tx.id}
                className={`flex items-center gap-3 py-3 ${i < recent.length - 1 ? 'border-b border-gray-50 dark:border-gray-800' : ''}`}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">{tx.description}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-gray-400 dark:text-gray-500">{formatDate(tx.date)}</span>
                    <Badge label={tx.category} variant="category" className="text-xs" />
                  </div>
                </div>
                <span className={`text-sm font-semibold flex-shrink-0 ${tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
                  {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
