import { useRadioStore } from '../store/useRadioStore';
import { PauseIcon, PlayIcon } from './icons';

export function MiniPlayer() {
  const { isPlaying, programa, toggle } = useRadioStore();

  return (
    <div className="flex items-center gap-3 bg-ink-900 px-4 py-2.5 text-white">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pausar rádio' : 'Tocar rádio'}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500"
      >
        {isPlaying ? <PauseIcon width={16} height={16} /> : <PlayIcon width={16} height={16} />}
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate font-sans text-sm font-medium leading-tight">
          {isPlaying ? 'No ar agora' : 'Pausado'} · {programa.nome}
        </p>
        <p className="truncate font-mono text-[11px] leading-tight text-ink-300">{programa.emissora}</p>
      </div>
      <button type="button" className="shrink-0 font-mono text-[11px] uppercase tracking-wide text-ink-300">
        Abrir no app
      </button>
    </div>
  );
}
