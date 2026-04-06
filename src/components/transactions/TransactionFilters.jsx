import { useApp } from '../../context/AppContext';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export default function TransactionFilters() {
  const { filters, setFilters } = useApp();

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
        <input
          type="text"
          className="input pl-9"
          placeholder="Search by description or category…"
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
        />
      </div>

      {/* Type filter */}
      <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
        <SlidersHorizontal size={14} className="text-gray-400 ml-2" />
        {['all', 'income', 'expense'].map((t) => (
          <button
            key={t}
            onClick={() => setFilters({ type: t })}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-all duration-200
              ${filters.type === t
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
        <ArrowUpDown size={14} className="text-gray-400 ml-2" />
        {[
          { value: 'date',   label: 'Date'   },
          { value: 'amount', label: 'Amount' },
        ].map((s) => (
          <button
            key={s.value}
            onClick={() => {
              if (filters.sortBy === s.value) {
                setFilters({ sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' });
              } else {
                setFilters({ sortBy: s.value, sortDir: 'desc' });
              }
            }}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1 transition-all duration-200
              ${filters.sortBy === s.value
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
          >
            {s.label}
            {filters.sortBy === s.value && (
              <span className="text-xs">{filters.sortDir === 'asc' ? '↑' : '↓'}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
