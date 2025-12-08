import { Signal } from 'lucide-react';

interface StatusCardProps {
  isFallback?: boolean;
}

export default function StatusCard({ isFallback = false }: StatusCardProps) {
  return (
    <div className="absolute top-6 left-6 z-[1000] bg-white rounded-2xl shadow-lg px-4 py-3 min-w-[140px]">
      <div className="flex items-center gap-2 mb-2">
        <div
          className={`h-2.5 w-full rounded-full ${isFallback ? 'bg-orange-500' : 'bg-green-500'}`}
          style={{ width: isFallback ? '40%' : '90%' }}
        />
        <span className="text-sm font-bold text-gray-800">{isFallback ? '40%' : '98%'}</span>
      </div>
      <div className="flex items-center gap-2">
        <Signal className={`w-5 h-5 ${isFallback ? 'text-orange-500' : 'text-blue-500'}`} />
        <span className="text-sm font-medium text-gray-700">{isFallback ? 'Poor' : 'Good'}</span>
      </div>
      <p className="text-xs text-gray-500 mt-1">Last seen: Just now</p>
    </div>
  );
}
