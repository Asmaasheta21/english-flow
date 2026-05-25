"use client";

interface Props {
  progress: number;
  total: number;
  label?: string;
  color?: string;
}

export default function ProgressBar({ progress, total, label, color = "bg-coral-500" }: Props) {
  const pct = total > 0 ? Math.round((progress / total) * 100) : 0;
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">{label}</span>
          <span className="text-sm font-semibold text-gray-900">{pct}%</span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-gray-500">{progress} of {total}</span>
      </div>
    </div>
  );
}
