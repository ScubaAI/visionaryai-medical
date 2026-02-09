'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

interface Action {
  label: string;
  variant: 'primary' | 'secondary' | 'danger';
  icon?: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}

interface RecoveryActionsProps {
  actions: Action[];
}

const buttonStyles = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

export default function RecoveryActions({ actions }: RecoveryActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={action.onClick}
          disabled={action.disabled}
          className={`
            inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold
            transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100
            ${buttonStyles[action.variant]}
          `}
        >
          {action.icon}
          {action.label}
        </button>
      ))}
    </div>
  );
}
