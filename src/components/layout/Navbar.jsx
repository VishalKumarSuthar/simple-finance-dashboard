import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Moon,
  Sun,
  Shield,
  Eye,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import Sidebar from './Sidebar';

export default function Navbar() {
  const { darkMode, toggleDark, role, setRole } = useApp();
  const [roleOpen, setRoleOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAdmin = role === 'admin';

  return (
    <>
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between px-4 lg:px-6 h-16">
          {/* Mobile menu button */}
          <button
            className="lg:hidden btn-ghost p-2"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>

          {/* Page logo (mobile) */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">F</span>
            </div>
            <span className="font-bold text-gray-900 dark:text-white text-sm">FinanceIQ</span>
          </div>

          <div className="hidden lg:block" />

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <button
              onClick={toggleDark}
              className="btn-ghost p-2.5 rounded-xl"
              title={darkMode ? 'Light mode' : 'Dark mode'}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleOpen((v) => !v)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium border transition-all duration-200
                  ${isAdmin
                    ? 'bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border-brand-200 dark:border-brand-800'
                    : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                  }`}
              >
                {isAdmin ? <Shield size={15} /> : <Eye size={15} />}
                <span className="hidden sm:inline">{isAdmin ? 'Admin' : 'Viewer'}</span>
                <ChevronDown size={14} className={`transition-transform ${roleOpen ? 'rotate-180' : ''}`} />
              </button>

              {roleOpen && (
                <div className="absolute right-0 mt-2 w-44 card shadow-lg py-1 animate-scale-in z-50">
                  <p className="px-3 py-1.5 text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider">
                    Switch Role
                  </p>
                  {['admin', 'viewer'].map((r) => (
                    <button
                      key={r}
                      onClick={() => { setRole(r); setRoleOpen(false); }}
                      className={`w-full text-left px-3 py-2.5 text-sm flex items-center gap-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors
                        ${role === r ? 'text-brand-600 dark:text-brand-400 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
                    >
                      {r === 'admin' ? <Shield size={14} /> : <Eye size={14} />}
                      <span className="capitalize">{r}</span>
                      {role === r && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Click-outside close for role dropdown */}
      {roleOpen && (
        <div className="fixed inset-0 z-30" onClick={() => setRoleOpen(false)} />
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-72 bg-white dark:bg-gray-900 shadow-2xl animate-slide-up">
            <div className="absolute top-4 right-4">
              <button
                onClick={() => setSidebarOpen(false)}
                className="btn-ghost p-2 rounded-xl"
              >
                <X size={18} />
              </button>
            </div>
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
