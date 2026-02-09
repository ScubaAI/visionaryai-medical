'use client';

import React from 'react';
import { AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

interface MedicalAlertProps {
  type: 'warning' | 'info' | 'success' | 'error';
  title: string;
  description: string;
  actions?: React.ReactNode;
}

const alertStyles = {
  warning: {
    container: 'bg-amber-50 border-amber-200',
    icon: 'text-amber-500',
    iconBg: 'bg-amber-100',
    title: 'text-amber-800',
    description: 'text-amber-700',
  },
  info: {
    container: 'bg-blue-50 border-blue-200',
    icon: 'text-blue-500',
    iconBg: 'bg-blue-100',
    title: 'text-blue-800',
    description: 'text-blue-700',
  },
  success: {
    container: 'bg-emerald-50 border-emerald-200',
    icon: 'text-emerald-500',
    iconBg: 'bg-emerald-100',
    title: 'text-emerald-800',
    description: 'text-emerald-700',
  },
  error: {
    container: 'bg-red-50 border-red-200',
    icon: 'text-red-500',
    iconBg: 'bg-red-100',
    title: 'text-red-800',
    description: 'text-red-700',
  },
};

const icons = {
  warning: AlertTriangle,
  info: Info,
  success: CheckCircle,
  error: XCircle,
};

export default function MedicalAlert({ type, title, description, actions }: MedicalAlertProps) {
  const styles = alertStyles[type];
  const Icon = icons[type];

  return (
    <div className={`p-4 rounded-xl border ${styles.container}`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${styles.iconBg}`}>
          <Icon className={`w-5 h-5 ${styles.icon}`} />
        </div>
        <div className="flex-1">
          <h4 className={`text-sm font-bold ${styles.title}`}>{title}</h4>
          <p className={`text-sm mt-1 ${styles.description}`}>{description}</p>
          {actions && <div className="mt-3">{actions}</div>}
        </div>
      </div>
    </div>
  );
}
