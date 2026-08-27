import { useState } from 'react';
import { PauseIcon, PlayIcon } from './icons';

interface AudioToggleButtonProps {
  label?: string;
  playingLabel?: string;
}

export function AudioToggleButton({ label = 'Ouvir resumo', playingLabel = 'Tocando resumo…' }: AudioToggleButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsPlaying((prev) => !prev)}
      aria-pressed={isPlaying}
      className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-white"
    >
      {isPlaying ? <PauseIcon width={16} height={16} /> : <PlayIcon width={16} height={16} />}
      {isPlaying ? playingLabel : label}
    </button>
  );
}
