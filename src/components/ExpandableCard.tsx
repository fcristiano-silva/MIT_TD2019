import { useState, type ReactNode } from 'react';
import { ChevronDownIcon } from './icons';

interface ExpandableCardProps {
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export function ExpandableCard({ title, subtitle, children, defaultOpen = false, className }: ExpandableCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={'rounded-2xl bg-paper-0 p-4 shadow-sm ring-1 ring-ink-100/50 ' + (className ?? '')}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-3 text-left"
      >
        <div>
          <p className="font-display text-base font-semibold text-ink-900">{title}</p>
          {subtitle ? <p className="mt-0.5 font-mono text-xs text-ink-500">{subtitle}</p> : null}
        </div>
        <ChevronDownIcon
          className={'mt-1 shrink-0 text-ink-500 transition-transform ' + (open ? 'rotate-180' : '')}
          width={20}
          height={20}
        />
      </button>
      {open ? <div className="mt-3 text-sm leading-relaxed text-ink-700">{children}</div> : null}
    </div>
  );
}
