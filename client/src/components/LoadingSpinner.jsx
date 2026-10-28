import React from 'react';
import { Stethoscope } from 'lucide-react';

export default function LoadingSpinner({ message = 'Loading specialist records...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="relative">
        <div className="w-14 h-14 rounded-full border-4 border-tealbrand-100 border-t-tealbrand-600 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Stethoscope className="w-5 h-5 text-tealbrand-600 animate-pulse" />
        </div>
      </div>
      <p className="mt-4 text-sm font-medium text-slate-600 animate-pulse">{message}</p>
    </div>
  );
}

