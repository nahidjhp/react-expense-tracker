import React, { useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import { fmt, todayISO } from '../utils/storage.js';
import Section from './Section.jsx';

export default function RemindersPage() 
{
  const { data, activeWallet, addReminder, deleteReminder, addTransaction } = useData();
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: data.categories[0]?.id,
    frequency: 'monthly',
    nextDate: todayISO(),
  });



  const submit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;
    addReminder({ ...form, amount: Number(form.amount), walletId: activeWallet });
    setForm({ ...form, title: '', amount: '' });
  };

 
  const myReminders = data.reminders.filter((r) => r.walletId === activeWallet);
  const dueToday = myReminders.filter((r) => r.nextDate <= todayISO());



  const markPaid = (r) => {
    addTransaction({ walletId: r.walletId, type: 'expense', title: r.title, amount: r.amount, date: todayISO(), category: r.category });
    const next = new Date(r.nextDate);
    next.setDate(next.getDate() + (r.frequency === 'weekly' ? 7 : 30));
    deleteReminder(r.id);
    addReminder({ ...r, nextDate: next.toISOString().slice(0, 10) });
  };

  return (
    <div className="space-y-6">
      {dueToday.length > 0 && (
       <div className="bg-rose/15 border border-rose/40 rounded-2xl p-4 text-sm">
          🔔 شما {dueToday.length} یادآوری سررسید شده دارید: {dueToday.map((d) => d.title).join('، ')}
        </div>
      )}
      <Section title="افزودن یادآوری هزینه دوره‌ای">
   <form onSubmit={submit} className="grid sm:grid-cols-5 gap-3">
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="مثلاً اجاره خانه"
            className="bg-panel2 rounded-xl px-3 py-2 text-sm placeholder:text-mist sm:col-span-2"
          />
       <input
        type="number"
        min="0"
         value={form.amount}
         onChange={(e) => setForm({ ...form, amount: e.target.value })}
       placeholder="مبلغ"
            className="num bg-panel2 rounded-xl px-3 py-2 text-sm placeholder:text-mist"
          />
          <select value={form.frequency} onChange={(e) => setForm({ ...form, frequency: e.target.value })} className="bg-panel2 rounded-xl px-3 py-2 text-sm">
      <option value="weekly">هفتگی</option>
            <option value="monthly">ماهانه</option>
       </select>
         <button type="submit" className="bg-gold text-ink font-bold rounded-xl text-sm">
            افزودن
          </button>
        </form>
      </Section>



  <Section title="یادآوری‌های فعال">
        <div className="space-y-2">
          {myReminders.length === 0 && <p className="text-mist text-sm text-center py-6">یادآوری‌ای ثبت نشده است.</p>}
          {myReminders.map((r) => (
            <div key={r.id} className="flex items-center justify-between bg-panel2 rounded-xl px-4 py-3">
              <div>
             <p className="text-sm font-bold">{r.title}</p>
                <p className="text-xs text-mist">
                  {r.frequency === 'weekly' ? 'هفتگی' : 'ماهانه'} · سررسید بعدی: {r.nextDate}
                </p>
              </div>
              <div className="flex items-center gap-3">
             <span className="num text-gold font-bold text-sm">{fmt(r.amount)}</span>
                <button onClick={() => markPaid(r)} className="text-teal text-xs">
                  پرداخت شد
            </button>
                <button onClick={() => deleteReminder(r.id)} className="text-mist hover:text-rose text-xs">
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
