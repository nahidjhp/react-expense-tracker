import React, { useRef, useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import { fmt, todayISO } from '../utils/storage.js';
import Section from './Section.jsx';

export default function ImportExportPage() {
  const { data, activeWallet, importTransactions } = useData();
   const fileRef = useRef(null);
  const [msg, setMsg] = useState('');

   const wTx = data.transactions.filter((t) => t.walletId === activeWallet);
  const catName = (id) => data.categories.find((c) => c.id === id)?.name || id;

  const exportCSV = () => {
     const header = 'title,amount,date,category,type';
    const rows = wTx.map((t) => [t.title, t.amount, t.date, catName(t.category), t.type].join(','));
     const csv = [header, ...rows].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
     a.href = url;
    a.download = 'transactions.csv';
    a.click();
     URL.revokeObjectURL(url);
  };

   const importCSV = (e) => {
  const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
    const lines = ev.target.result.split('\n').map((l) => l.trim()).filter(Boolean);
   const [header, ...rows] = lines;
    const cols = header.split(',').map((c) => c.trim().toLowerCase());
      const list = rows.map((row) => {
      const vals = row.split(',');
        const obj = {};
        cols.forEach((c, i) => (obj[c] = vals[i]));
   return {
      walletId: activeWallet,
       title: obj.title || 'بدون عنوان',
        amount: Number(obj.amount) || 0,
          date: obj.date || todayISO(),
          category: data.categories.find((c) => c.name === obj.category)?.id || 'other_e',
          type: obj.type === 'income' ? 'income' : 'expense',
           };
      });
      importTransactions(list);
      setMsg(`${list.length} تراکنش با موفقیت درون‌ریزی شد.`);
    };
    reader.readAsText(file);
  };

  const exportPDF = () => window.print();

  return (
   <div className="space-y-6">
      <Section title="خروجی گرفتن از داده‌ها">
        <div className="flex flex-wrap gap-3">
          <button onClick={exportCSV} className="bg-gold text-ink font-bold rounded-xl px-5 py-3 text-sm">
            دانلود CSV
          </button>
          <button onClick={exportPDF} className="bg-panel2 text-cream font-bold rounded-xl px-5 py-3 text-sm border border-mist/30">
            دانلود / چاپ PDF
          </button>
        </div>
      </Section>
      <Section title="درون‌ریزی تراکنش‌ها (CSV)">
        <input ref={fileRef} type="file" accept=".csv" onChange={importCSV} className="text-sm" />
        {msg && <p className="text-teal text-xs mt-3">{msg}</p>}
        <p className="text-mist text-xs mt-2">قالب فایل: title,amount,date,category,type</p>
      </Section>

      <div id="print-area" className="hidden print:block p-6">
        <h2 className="text-xl font-bold mb-4">گزارش تراکنش‌ها</h2>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className="border p-2">عنوان</th>
              <th className="border p-2">مبلغ</th>
              <th className="border p-2">تاریخ</th>
              <th className="border p-2">دسته‌بندی</th>
              <th className="border p-2">نوع</th>
            </tr>
          </thead>
          <tbody>
            {wTx.map((t) => (
              <tr key={t.id}>
                <td className="border p-2">{t.title}</td>
                <td className="border p-2">{fmt(t.amount)}</td>
                <td className="border p-2">{t.date}</td>
                <td className="border p-2">{catName(t.category)}</td>
                <td className="border p-2">{t.type === 'income' ? 'درآمد' : 'هزینه'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
