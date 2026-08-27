import { useProfileStore } from '../store/useProfileStore';
import { AvatarIcon } from './icons';

interface TopBarProps {
  title?: string;
}

export function TopBar({ title }: TopBarProps) {
  const openSelector = useProfileStore((s) => s.openSelector);

  return (
    <header className="flex items-center justify-between bg-ink-900 px-4 py-3 text-white">
      {title ? (
        <h1 className="font-display text-lg font-semibold">{title}</h1>
      ) : (
        <span className="font-display text-2xl font-bold tracking-tight">
          GZH<span className="text-brand-400">.</span>
        </span>
      )}
      <button
        type="button"
        onClick={openSelector}
        aria-label="Trocar de perfil"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-700"
      >
        <AvatarIcon width={20} height={20} />
      </button>
    </header>
  );
}
