import { useState } from 'react';
import { useApp } from '../context/AppContext';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionTable from '../components/transactions/TransactionTable';
import TransactionForm from '../components/transactions/TransactionForm';
import Button from '../components/ui/Button';
import { exportToCSV, exportToJSON } from '../utils/exportData';
import { Plus, Download, FileJson } from 'lucide-react';

export default function Transactions() {
  const { filteredTransactions, isAdmin } = useApp();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Export buttons */}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => exportToCSV(filteredTransactions)}
            title="Export CSV"
          >
            <Download size={14} />
            <span className="hidden sm:inline">CSV</span>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => exportToJSON(filteredTransactions)}
            title="Export JSON"
          >
            <FileJson size={14} />
            <span className="hidden sm:inline">JSON</span>
          </Button>

          {/* Add button (admin only) */}
          {isAdmin && (
            <Button variant="primary" size="sm" onClick={() => setShowForm(true)}>
              <Plus size={14} />
              Add Transaction
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <TransactionFilters />

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <TransactionTable />
      </div>

      {/* Add form modal */}
      {showForm && <TransactionForm onClose={() => setShowForm(false)} />}
    </div>
  );
}
