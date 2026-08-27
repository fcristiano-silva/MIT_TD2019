import type { ReactNode } from 'react';

interface PillProps {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  activeClassName?: string;
}

export function Pill({ active, onClick, children, activeClassName }: PillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        'shrink-0 rounded-full px-4 py-2 text-sm font-medium font-sans transition-colors ' +
        (active
          ? (activeClassName ?? 'bg-brand-500 text-white')
          : 'bg-paper-100 text-ink-700 hover:bg-paper-200')
      }
    >
      {children}
    </button>
  );
}
