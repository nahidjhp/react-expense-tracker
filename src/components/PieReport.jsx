import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { useData } from '../context/DataContext.jsx';
import Section from './Section.jsx';




export default function PieReport() {
  const { data, activeWallet } = useData();
    const canvasRef = useRef(null);
  const chartRef = useRef(null);

    const wTx = data.transactions.filter((t) => t.walletId === activeWallet && t.type === 'expense');
  const byCat = {};
  wTx.forEach((t) => {
    byCat[t.category] = (byCat[t.category] || 0) + Number(t.amount);
  });
  const cats = Object.keys(byCat).map(
    (id) => data.categories.find((c) => c.id === id) || { id, name: id, color: '#7C7A9C' }
  );

 
 
 
  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();
       chartRef.current = new Chart(canvasRef.current, {
      type: 'pie',
      data: {
        labels: cats.map((c) => c.name),
        datasets: [{ data: cats.map((c) => byCat[c.id]), backgroundColor: cats.map((c) => c.color), borderWidth: 0 }],
      },
      options: { plugins: { legend: { position: 'bottom', labels: { color: '#F5F3EE', font: { family: 'Vazirmatn' } } } } },
    });
    return () => chartRef.current && chartRef.current.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(byCat)]);

 
 
 
  return (
    <Section title="هزینه‌ها بر اساس دسته‌بندی">
        {cats.length === 0 ? (
        <p className="text-mist text-sm text-center py-10">هنوز هزینه‌ای ثبت نشده است.</p>
      ) : (
        <div className="h-64">
          <canvas ref={canvasRef}></canvas>
        </div>
      )}
    </Section>
  );
}
