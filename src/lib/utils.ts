import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatEthiopianDate(gregorianDateStr: string) {
  const date = new Date(gregorianDateStr);
  const etYear = date.getFullYear() - 8; // Approximation
  const etMonth = "Tir"; // Hardcoded for demo/simplicity or can be a map
  const etDay = date.getDate();
  return `${etDay} ${etMonth}, ${etYear} EC`;
}

export function getStatusColor(status: string) {
  switch (status.toLowerCase()) {
    case 'active': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'expired': return 'bg-rose-100 text-rose-700 border-rose-200';
    case 'suspended': return 'bg-slate-100 text-slate-700 border-slate-200';
    case 'revoked': return 'bg-red-100 text-red-700 border-red-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
}
