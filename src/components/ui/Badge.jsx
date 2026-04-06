import { clsx } from 'clsx';

const typeStyles = {
  income:  'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300',
  expense: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300',
};

const categoryStyles = {
  Food:          'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300',
  Salary:        'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300',
  Freelance:     'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
  Rent:          'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300',
  Transport:     'bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300',
  Shopping:      'bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300',
  Healthcare:    'bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300',
  Entertainment: 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300',
  Utilities:     'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300',
  Other:         'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
};

export default function Badge({ label, variant = 'category', className = '' }) {
  const style =
    variant === 'type'
      ? typeStyles[label] || typeStyles.expense
      : categoryStyles[label] || categoryStyles.Other;

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize',
        style,
        className
      )}
    >
      {label}
    </span>
  );
}
