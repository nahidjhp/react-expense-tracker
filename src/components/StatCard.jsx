import React from 'react';
import { fmt } from '../utils/storage.js';

export default function StatCard({ label, value, accent, icon }) {
  return (
    <div className="bg-panel rounded-2xl p-5 flex-1 min-w-[150px]">
      <div className="flex items-center justify-between mb-2">
        <span className="text-mist text-xs">{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <div className="text-xl font-extrabold num" style={{ color: accent }}>
        {fmt(value)} <span className="text-xs text-mist">تومان</span>
      </div>
    </div>
  );
}
