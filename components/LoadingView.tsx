import React from 'react';
import { PacmanLoader } from './PacmanLoader';

export const LoadingView: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center fixed inset-0 bg-slate-100 bg-opacity-95 z-50">
        <PacmanLoader />
        <p className="mt-8 text-gray-700 text-2xl font-semibold">Fusing your vision...</p>
        <p className="mt-2 text-gray-500">Gemini is gobbling up the pixels!</p>
    </div>
  );
};