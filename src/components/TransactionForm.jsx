import React, { useEffect, useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import { todayISO } from '../utils/storage.js';

export default function TransactionForm({ onDone }) {
  const { data, activeWallet, addTransaction } = useData();
  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(todayISO());
  const [category, setCategory] = useState('');

  const cats = data.categories.filter((c) => c.type === type || c.type === 'both');
  useEffect(() => {
    if (cats[0]) setCategory(cats[0].id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const submit = (e) => {
    e.preventDefault();
    if (!title || !amount || !category) return;
    addTransaction({ walletId: activeWallet, type, title, amount: Number(amount), date, category });
    setTitle('');
    setAmount('');
    if (onDone) onDone();
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="flex bg-panel2 rounded-xl p-1">
        <button
          type="button"
          onClick={() => setType('expense')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${type === 'expense' ? 'bg-rose text-ink' : 'text-mist'}`}
        >
          هزینه
        </button>
        <button
          type="button"
          onClick={() => setType('income')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${type === 'income' ? 'bg-teal text-ink' : 'text-mist'}`}
        >
          درآمد
        </button>
      </div>
      <input
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="عنوان تراکنش"
        className="w-full bg-panel2 rounded-xl px-4 py-3 text-sm placeholder:text-mist"
      />
      <div className="grid grid-cols-2 gap-3">
        <input
          required
          type="number"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="مبلغ (تومان)"
          className="num bg-panel2 rounded-xl px-4 py-3 text-sm placeholder:text-mist"
        />
        <input
          required
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="bg-panel2 rounded-xl px-4 py-3 text-sm num"
        />
      </div>
      <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-panel2 rounded-xl px-4 py-3 text-sm">
        {cats.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <button type="submit" className="w-full bg-gold text-ink font-bold rounded-xl py-3 text-sm hover:brightness-110 transition">
        افزودن تراکنش
      </button>
    </form>
  );
}
