export default function InsightCard({ icon: Icon, label, value, sub, color = 'brand', trend }) {
  const colorMap = {
    brand:   'bg-brand-50 dark:bg-brand-950   text-brand-600 dark:text-brand-400',
    emerald: 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400',
    red:     'bg-red-50 dark:bg-red-950       text-red-600   dark:text-red-400',
    amber:   'bg-amber-50 dark:bg-amber-950   text-amber-600 dark:text-amber-400',
    violet:  'bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400',
  };

  return (
    <div className="card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 animate-slide-up">
      <div className="flex items-start gap-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${colorMap[color]}`}>
          <Icon size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">{label}</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white truncate">{value}</p>
          {sub && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-1">
              {trend === 'up'   && <span className="text-red-500">↑</span>}
              {trend === 'down' && <span className="text-emerald-500">↓</span>}
              {sub}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
