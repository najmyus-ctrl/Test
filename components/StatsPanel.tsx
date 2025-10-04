
import React from 'react';

interface StatsPanelProps {
  icon: React.ReactNode;
  count: number;
  label: string;
  colorClasses: string;
}

const StatsPanel: React.FC<StatsPanelProps> = ({ icon, count, label, colorClasses }) => {
  return (
    <div className={`flex-1 flex flex-col items-center justify-center p-4 rounded-2xl shadow-lg border-4 border-black ${colorClasses}`}>
      <div className="text-5xl mb-2">{icon}</div>
      <span className="text-4xl font-bold text-black">{count}</span>
      <span className="text-xl font-bold text-black">{label}</span>
    </div>
  );
};

export default StatsPanel;
