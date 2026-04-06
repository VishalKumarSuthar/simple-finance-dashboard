import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Lightbulb,
} from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { path: '/',              label: 'Dashboard',    icon: LayoutDashboard },
  { path: '/transactions',  label: 'Transactions', icon: ArrowLeftRight   },
  { path: '/insights',      label: 'Insights',     icon: Lightbulb        },
];

export default function Sidebar({ onClose }) {
  const location = useLocation();
  const { isAdmin } = useApp();

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-100 dark:border-gray-800">
        <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
          <span className="text-white text-sm font-bold">F</span>
        </div>
        <div>
          <p className="font-bold text-gray-900 dark:text-white text-sm leading-none">FinanceIQ</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {isAdmin ? 'Admin Panel' : 'Viewer Mode'}
          </p>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ path, label, icon: Icon }) => {
          const active = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              onClick={onClose}
              className={clsx('nav-link', active && 'nav-link-active')}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-gray-100 dark:border-gray-800">
        <p className="text-xs text-gray-400 dark:text-gray-600">
          {new Date().toLocaleDateString('en-IN', { dateStyle: 'medium' })}
        </p>
      </div>
    </div>
  );
}
