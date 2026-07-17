import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import Dashboard from './Dashboard.jsx';
import TransactionsPage from './TransactionsPage.jsx';
import CategoriesPage from './CategoriesPage.jsx';
import WalletsPage from './WalletsPage.jsx';
import RemindersPage from './RemindersPage.jsx';
import ImportExportPage from './ImportExportPage.jsx';
import ProfilePage from './ProfilePage.jsx';

    const NAV = [
  { key: 'dashboard', label: 'داشبورد', icon: '🏠' },
  { key: 'transactions', label: 'تراکنش‌ها', icon: '💰' },
  { key: 'categories', label: 'دسته‌بندی‌ها', icon: '🏷' },
  { key: 'wallets', label: 'کیف پول‌ها', icon: '👛' },
  { key: 'reminders', label: 'یادآوری‌ها', icon: '⏰' },
  { key: 'importexport', label: 'درون/برون‌ریزی', icon: '📝' },
  { key: 'profile', label: 'پروفایل', icon: '🙋‍♂️🙋‍♀️' },
];

 export default function AppShell() {
  const { user } = useAuth();
  const { data, activeWallet, setActiveWallet } = useData();
  const [page, setPage] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);

const pages = {
    dashboard: <Dashboard />,
    transactions: <TransactionsPage />,
    categories: <CategoriesPage />,
    wallets: <WalletsPage />,
    reminders: <RemindersPage />,
    importexport: <ImportExportPage />,
    profile: <ProfilePage />,
  };

   return (
    <div className="min-h-screen flex flex-col md:flex-row">
        <aside className={`bg-panel md:w-64 w-full md:min-h-screen p-5 flex-shrink-0 ${menuOpen ? '' : 'hidden md:block'}`}>
        <div className="flex items-center gap-2 mb-8">
           <div className="w-9 h-9 rounded-xl bg-gold text-ink font-extrabold flex items-center justify-center">م</div>
          <div>
            <p className="font-extrabold text-sm">مدیریت هزینه ها</p>
            <p className="text-mist text-[11px]">{user.fullName}</p>
          </div>
        </div>

           <select value={activeWallet} onChange={(e) => setActiveWallet(e.target.value)} className="w-full bg-panel2 rounded-xl px-3 py-2 text-sm mb-6">
          {data.wallets.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name}
            </option>
          ))}
        </select>

        <nav className="space-y-1">
            {NAV.map((n) => (
            <button
              key={n.key}
              onClick={() => {
                setPage(n.key);
                  setMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                page === n.key ? 'bg-gold text-ink font-bold' : 'text-mist hover:bg-panel2'
              }`}
            >
                <span>{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>
        </aside>

      <div className="md:hidden flex items-center justify-between bg-panel p-4">
           <span className="font-extrabold">مدیریت هزینه ها</span>
         <button onClick={() => setMenuOpen((o) => !o)} className="bg-panel2 rounded-lg px-3 py-1 text-sm">
          منو ☰
        </button>
      </div>

       <main className="flex-1 p-4 md:p-8">{pages[page]}</main>
        </div>
  );
}
