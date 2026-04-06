import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatDate, formatCurrency } from '../../utils/formatters';
import Badge from '../ui/Badge';
import TransactionForm from './TransactionForm';
import { Pencil, Trash2 } from 'lucide-react';

export default function TransactionRow({ tx }) {
  const { deleteTransaction, isAdmin } = useApp();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isIncome = tx.type === 'income';

  return (
    <>
      <tr className="group border-b border-gray-50 dark:border-gray-800/60 hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition-colors duration-150">
        {/* Date */}
        <td className="px-4 py-3.5 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
          {formatDate(tx.date)}
        </td>

        {/* Description */}
        <td className="px-4 py-3.5">
          <p className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-tight">{tx.description}</p>
        </td>

        {/* Category */}
        <td className="px-4 py-3.5 hidden sm:table-cell">
          <Badge label={tx.category} variant="category" />
        </td>

        {/* Type */}
        <td className="px-4 py-3.5 hidden md:table-cell">
          <Badge label={tx.type} variant="type" />
        </td>

        {/* Amount */}
        <td className="px-4 py-3.5 text-right">
          <span className={`text-sm font-semibold ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {isIncome ? '+' : '-'}{formatCurrency(tx.amount)}
          </span>
        </td>

        {/* Actions (admin only) */}
        {isAdmin && (
          <td className="px-4 py-3.5">
            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <button
                onClick={() => setEditing(true)}
                className="p-1.5 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-950 text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                title="Edit"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={() => setConfirmDelete(true)}
                className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                title="Delete"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </td>
        )}
      </tr>

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <tr>
          <td colSpan={isAdmin ? 6 : 5}>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setConfirmDelete(false)} />
              <div className="relative card p-6 shadow-2xl w-full max-w-sm animate-scale-in">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Delete Transaction?</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
                  "<span className="font-medium text-gray-700 dark:text-gray-300">{tx.description}</span>" will be permanently removed.
                </p>
                <div className="flex gap-3">
                  <button className="btn-secondary flex-1" onClick={() => setConfirmDelete(false)}>Cancel</button>
                  <button
                    className="btn-danger flex-1"
                    onClick={() => { deleteTransaction(tx.id); setConfirmDelete(false); }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}

      {editing && <TransactionForm transaction={tx} onClose={() => setEditing(false)} />}
    </>
  );
}
