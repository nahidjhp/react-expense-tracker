import React, { useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import { DEFAULT_CATEGORIES } from '../data/defaults.js';
import Section from './Section.jsx';

export default function CategoriesPage() {
  const { data, addCategory, deleteCategory } = useData();
  const [name, setName] = useState('');
   const [type, setType] = useState('expense');
  const [color, setColor] = useState('#F2B705');

    const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCategory({ name: name.trim(), type, color });
    setName('');
  };

return (
    <Section title="مدیریت دسته‌بندی‌ها">
         <form onSubmit={submit} className="grid sm:grid-cols-4 gap-3 mb-5">
        <input
    value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="نام دسته‌بندی جدید"
          className="bg-panel2 rounded-xl px-3 py-2 text-sm placeholder:text-mist sm:col-span-2"
        />
        <select value={type} onChange={(e) => setType(e.target.value)} className="bg-panel2 rounded-xl px-3 py-2 text-sm">
       <option value="expense">هزینه</option>
          <option value="income">درآمد</option>
        </select>
        <div className="flex gap-2">
          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="bg-panel2 rounded-xl h-10 w-12" />
          <button type="submit" className="flex-1 bg-gold text-ink font-bold rounded-xl text-sm">
            افزودن
          </button>
        </div>
            </form>
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        {data.categories.map((c) => (
       <div key={c.id} className="flex items-center justify-between bg-panel2 rounded-xl px-4 py-3">
            <div className="flex items-center gap-2">
         <span className="w-3 h-3 rounded-full" style={{ background: c.color }}></span>
         <span className="text-sm">{c.name}</span>
              <span className="text-[10px] text-mist">{c.type === 'income' ? 'درآمد' : 'هزینه'}</span>
            </div>
            {!DEFAULT_CATEGORIES.find((d) => d.id === c.id) && (
         <button onClick={() => deleteCategory(c.id)} className="text-mist hover:text-rose text-xs">
                حذف
              </button>
         )}
          </div>
       ))}
      </div>
    </Section>
  );
}
