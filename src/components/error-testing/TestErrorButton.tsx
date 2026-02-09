'use client';

import React from 'react';
import { Bug } from 'lucide-react';

export default function TestErrorButton() {
  const handleClick = () => {
    throw new Error('Test error triggered by button');
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 px-3 py-2 bg-slate-800 text-white text-xs rounded-lg hover:bg-slate-700 transition-colors"
      title="Trigger test error"
    >
      <Bug size={14} />
      Test Error
    </button>
  );
}
