import { createContext, useContext, useEffect, useReducer, useCallback } from 'react';
import { mockTransactions } from '../data/mockData';

const getInitialState = () => {
  try {
    const saved = localStorage.getItem('financeApp');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        transactions: parsed.transactions ?? mockTransactions,
        role:         parsed.role         ?? 'admin',
        darkMode:     parsed.darkMode     ?? false,
        filters: {
          search:  '',
          type:    'all',
          sortBy:  'date',
          sortDir: 'desc',
        },
      };
    }
  } catch (_) { /* ignore */ }

  return {
    transactions: mockTransactions,
    role:         'admin',
    darkMode:     false,
    filters: {
      search:  '',
      type:    'all',
      sortBy:  'date',
      sortDir: 'desc',
    },
  };
};


function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };

    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case 'SET_ROLE':
      return { ...state, role: action.payload };

    case 'TOGGLE_DARK':
      return { ...state, darkMode: !state.darkMode };

    case 'RESET_TRANSACTIONS':
      return { ...state, transactions: mockTransactions };

    default:
      return state;
  }
}


const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, getInitialState);

  
  useEffect(() => {
    const { filters: _f, ...persistable } = state;
    localStorage.setItem('financeApp', JSON.stringify(persistable));
  }, [state]);

  
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  
  const addTransaction = useCallback((tx) => {
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: { ...tx, id: crypto.randomUUID(), date: tx.date || new Date().toISOString().slice(0, 10) },
    });
  }, []);

  const editTransaction = useCallback((tx) => {
    dispatch({ type: 'EDIT_TRANSACTION', payload: tx });
  }, []);

  const deleteTransaction = useCallback((id) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  }, []);

  const setFilters = useCallback((filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  }, []);

  const setRole = useCallback((role) => {
    dispatch({ type: 'SET_ROLE', payload: role });
  }, []);

  const toggleDark = useCallback(() => {
    dispatch({ type: 'TOGGLE_DARK' });
  }, []);

  const resetTransactions = useCallback(() => {
    dispatch({ type: 'RESET_TRANSACTIONS' });
  }, []);

  
  const filteredTransactions = (() => {
    let list = [...state.transactions];

    if (state.filters.type !== 'all') {
      list = list.filter((t) => t.type === state.filters.type);
    }

    if (state.filters.search.trim()) {
      const q = state.filters.search.toLowerCase();
      list = list.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => {
      const dir = state.filters.sortDir === 'asc' ? 1 : -1;
      if (state.filters.sortBy === 'amount') return (a.amount - b.amount) * dir;
      if (state.filters.sortBy === 'date')   return (a.date.localeCompare(b.date)) * dir;
      return 0;
    });

    return list;
  })();

  return (
    <AppContext.Provider
      value={{
        ...state,
        filteredTransactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
        setFilters,
        setRole,
        toggleDark,
        resetTransactions,
        isAdmin: state.role === 'admin',
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
