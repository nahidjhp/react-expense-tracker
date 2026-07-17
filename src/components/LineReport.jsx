import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { useData } from '../context/DataContext.jsx';
import Section from './Section.jsx';

export default function LineReport() {
  const { data, activeWallet } = useData();
  const canvasRef = useRef(null);
   const chartRef = useRef(null);
  const wTx = data.transactions.filter((t) => t.walletId === activeWallet);

     const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(d.toISOString().slice(0, 7));
  }
  const incomeSeries = months.map((m) =>
    wTx.filter((t) => t.type === 'income' && t.date?.slice(0, 7) === m).reduce((s, t) => s + Number(t.amount), 0)
  );
   const expenseSeries = months.map((m) =>
      wTx.filter((t) => t.type === 'expense' && t.date?.slice(0, 7) === m).reduce((s, t) => s + Number(t.amount), 0)
  );

  
  
  
  
  useEffect(() => {
    if (!canvasRef.current) return;
      if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          { label: 'درآمد', data: incomeSeries, borderColor: '#2DD4BF', backgroundColor: '#2DD4BF33', tension: 0.35, fill: true },
          { label: 'هزینه', data: expenseSeries, borderColor: '#FB6F92', backgroundColor: '#FB6F9233', tension: 0.35, fill: true },
        ],
      },
          options: {
        plugins: { legend: { labels: { color: '#F5F3EE', font: { family: 'Vazirmatn' } } } },
        scales: {
          x: { ticks: { color: '#9691C4' }, grid: { color: '#2a2860' } },
          y: { ticks: { color: '#9691C4' }, grid: { color: '#2a2860' } },
        },
      },
   
   
   
    });
   
   
   
    return () => chartRef.current && chartRef.current.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(incomeSeries), JSON.stringify(expenseSeries)]);

  return (
    <Section title="روند درآمد و هزینه (۶ ماه اخیر)">
   
      <div className="h-64">
        <canvas ref={canvasRef}></canvas>
      </div>
    </Section>
  );
}
