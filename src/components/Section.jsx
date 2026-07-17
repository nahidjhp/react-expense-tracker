import React from 'react';

export default function Section({ title, children, action }) {
  return (
    <div className="bg-panel rounded-2xl p-5 fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-lg">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}
