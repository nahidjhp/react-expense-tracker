import React from 'react';
import { useData } from '../context/DataContext.jsx';
import { fmt } from '../utils/storage.js';
import StatCard from './StatCard.jsx';
import PieReport from './PieReport.jsx';
import LineReport from './LineReport.jsx';

export default function Dashboard() {
  const { data, activeWallet } = useData();
   const wTx = data.transactions.filter((t) => t.walletId === activeWallet);
  const income = wTx.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0);
  const expense = wTx.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0);
   const balance = income - expense;

  const thisMonth = new Date().toISOString().slice(0, 7);
  const monthTx = wTx.filter((t) => t.date?.slice(0, 7) === thisMonth);
   const monthIncome = monthTx.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0);
  const monthExpense = monthTx.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0);

  const walletName = data.wallets.find((w) => w.id === activeWallet)?.name || '';

  return (
    <div className="space-y-6">
   <div className="bg-gradient-to-l from-panel2 to-panel rounded-3xl p-7 card-glow relative overflow-hidden">
      <div className="absolute -left-10 -top-10 w-40 h-40 bg-gold/10 rounded-full blur-2xl"></div>
      <p className="text-mist text-sm mb-1">موجودی {walletName}</p>
        <h2 className="text-4xl font-extrabold num text-gold">
          {fmt(balance)} <span className="text-base text-mist">تومان</span>
        </h2>
  <div className="flex gap-6 mt-5 text-sm">
          <div>
            <span className="text-teal">▲</span> درآمد این ماه: <span className="num font-bold">{fmt(monthIncome)}</span>
            </div>
             <div>
            <span className="text-rose">▼</span> هزینه این ماه: <span className="num font-bold">{fmt(monthExpense)}</span>
      </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <StatCard label="کل درآمد" value={income} accent="#2DD4BF" icon="↑" />
        <StatCard label="کل هزینه" value={expense} accent="#FB6F92" icon="↓" />
        <StatCard label="تعداد تراکنش" value={wTx.length} accent="#F2B705" icon="≡" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <PieReport />
        <LineReport />
      </div>
    </div>
  );
}
