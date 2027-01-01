import React from 'react';
import { Loader2 } from 'lucide-react';
import { useServerWaking } from '../../utils/serverWake';

const LoadingSpinner = ({ message = "טוען..." }) => {
  const serverWaking = useServerWaking();

  return (
    <div className="min-h-[70vh] bg-surface flex items-center justify-center">
      <div className="flex flex-col items-center">
        <Loader2 className="w-8 h-8 animate-spin text-brand mb-4" />
        <p className="text-muted">{serverWaking ? "השרת מתעורר, זה יכול לקחת עד דקה..." : message}</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
