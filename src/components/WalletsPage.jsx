import React, { useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import { fmt, todayISO } from '../utils/storage.js';
import Section from './Section.jsx';

export default function WalletsPage() {
  const { data, activeWallet, setActiveWallet, addWallet, deleteWallet, transferBetweenWallets } = useData();
  const [name, setName] = useState('');
  const [type, setType] = useState('cash');
  const [transfer, setTransfer] = useState({ from: '', to: '', amount: '' });

  const balanceOf = (id) => {
    const tx = data.transactions.filter((t) => t.walletId === id);
    return (
      tx.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0) -
      tx.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
    );
  };

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addWallet(name.trim(), type);
    setName('');
  };

  const doTransfer = (e) => {
    e.preventDefault();
    if (!transfer.from || !transfer.to || !transfer.amount) return;
    transferBetweenWallets(transfer.from, transfer.to, Number(transfer.amount), todayISO());
    setTransfer({ from: '', to: '', amount: '' });
  };

  const typeLabel = { cash: 'کیف پول نقدی', bank: 'حساب بانکی', credit: 'کارت اعتباری' };

  return (
    <div className="space-y-6">
      <Section title="کیف پول‌های من">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 mb-5">
          {data.wallets.map((w) => (
            <div
              key={w.id}
              onClick={() => setActiveWallet(w.id)}
              className={`cursor-pointer rounded-xl px-4 py-3 border ${
                activeWallet === w.id ? 'border-gold bg-panel2' : 'border-transparent bg-panel2/60'
              }`}
            >
              <p className="text-sm font-bold">{w.name}</p>
              <p className="text-[11px] text-mist mb-1">{typeLabel[w.type] || w.type}</p>
              <p className="num text-gold font-bold">
                {fmt(balanceOf(w.id))} <span className="text-[10px] text-mist">تومان</span>
              </p>
              {data.wallets.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteWallet(w.id);
                  }}
                  className="text-mist hover:text-rose text-[11px] mt-1"
                >
                  حذف
                </button>
              )}
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="grid sm:grid-cols-3 gap-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="نام کیف پول جدید"
            className="bg-panel2 rounded-xl px-3 py-2 text-sm placeholder:text-mist"
          />
          <select value={type} onChange={(e) => setType(e.target.value)} className="bg-panel2 rounded-xl px-3 py-2 text-sm">
            <option value="cash">کیف پول نقدی</option>
            <option value="bank">حساب بانکی</option>
            <option value="credit">کارت اعتباری</option>
          </select>
          <button type="submit" className="bg-gold text-ink font-bold rounded-xl text-sm">
            افزودن کیف پول
          </button>
        </form>
      </Section>

      <Section title="انتقال بین کیف پول‌ها">
        <form onSubmit={doTransfer} className="grid sm:grid-cols-4 gap-3">
          <select value={transfer.from} onChange={(e) => setTransfer({ ...transfer, from: e.target.value })} className="bg-panel2 rounded-xl px-3 py-2 text-sm">
            <option value="">از کیف پول</option>
            {data.wallets.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
          <select value={transfer.to} onChange={(e) => setTransfer({ ...transfer, to: e.target.value })} className="bg-panel2 rounded-xl px-3 py-2 text-sm">
            <option value="">به کیف پول</option>
            {data.wallets.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
          <input
            type="number"
            min="0"
            value={transfer.amount}
            onChange={(e) => setTransfer({ ...transfer, amount: e.target.value })}
            placeholder="مبلغ"
            className="num bg-panel2 rounded-xl px-3 py-2 text-sm placeholder:text-mist"
          />
          <button type="submit" className="bg-gold text-ink font-bold rounded-xl text-sm">
            انتقال
          </button>
        </form>
      </Section>
    </div>
  );
}
