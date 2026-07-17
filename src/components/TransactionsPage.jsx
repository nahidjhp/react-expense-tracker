import React, { useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import { fmt } from '../utils/storage.js';
import Section from './Section.jsx';
import TransactionForm from './TransactionForm.jsx';

export default function TransactionsPage() {
  const { data, activeWallet, deleteTransaction } = useData();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [showForm, setShowForm] = useState(false);

 
 
 
  let list = data.transactions.filter((t) => t.walletId === activeWallet);
  if (search) {
    const s = search.trim();
    list = list.filter((t) => t.title.includes(s) || String(t.amount).includes(s));
  }
  if (catFilter !== 'all') list = list.filter((t) => t.category === catFilter);
  if (from) list = list.filter((t) => t.date >= from);
  if (to) list = list.filter((t) => t.date <= to);

  const catName = (id) => data.categories.find((c) => c.id === id)?.name || id;
  const catColor = (id) => data.categories.find((c) => c.id === id)?.color || '#7C7A9C';

  return (
   
   
   <div className="space-y-6">
      <Section
        title="تراکنش‌ها"
        action={
          <button onClick={() => setShowForm((s) => !s)} className="bg-gold text-ink text-xs font-bold px-4 py-2 rounded-lg">
            {showForm ? 'بستن فرم' : '+ تراکنش جدید'}
          </button>
        }
      >
        {showForm && (
          <div className="mb-5">
            <TransactionForm onDone={() => setShowForm(false)} />
          </div>
        )}

        <div className="grid sm:grid-cols-4 gap-3 mb-4">
          <input
        value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو بر اساس عنوان یا مبلغ"
            className="bg-panel2 rounded-xl px-3 py-2 text-sm placeholder:text-mist sm:col-span-2"
          />
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="bg-panel2 rounded-xl px-3 py-2 text-sm">
            <option value="all">همه دسته‌بندی‌ها</option>
            {data.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
             </option>
            ))}
          </select>
          <div className="flex gap-2">
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="bg-panel2 rounded-xl px-2 py-2 text-xs num w-full" title="از تاریخ" />
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="bg-panel2 rounded-xl px-2 py-2 text-xs num w-full" title="تا تاریخ" />
          </div>
        </div>

        <div className="space-y-2 max-h-[480px] overflow-y-auto">
          {list.length === 0 && <p className="text-mist text-sm text-center py-8">تراکنشی یافت نشد.</p>}
          {list.map((t) => (
            <div key={t.id} className="flex items-center justify-between bg-panel2 rounded-xl px-4 py-3">
              <div className="flex items-center gap-3">
             <span className="w-2.5 h-2.5 rounded-full" style={{ background: catColor(t.category) }}></span>
                <div>
                  <p className="text-sm font-bold">{t.title}</p>
                 <p className="text-xs text-mist">
                    {catName(t.category)} · {t.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`num font-bold text-sm ${t.type === 'income' ? 'text-teal' : 'text-rose'}`}>
               {t.type === 'income' ? '+' : '-'}
                  {fmt(t.amount)}
                </span>
               <button onClick={() => deleteTransaction(t.id)} className="text-mist hover:text-rose text-xs">
                  حذف
                </button>
              </div>
           </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
