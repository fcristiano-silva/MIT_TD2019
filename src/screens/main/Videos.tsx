import { useState } from 'react';
import { HeartIcon, RadioTvIcon } from '../../components/icons';
import { VIDEOS, videoImage } from '../../data/videos';

export function Videos() {
  const [ativoId, setAtivoId] = useState(VIDEOS[0].id);
  const [curtidas, setCurtidas] = useState<Record<string, { curtido: boolean; total: number }>>(
    Object.fromEntries(VIDEOS.map((v) => [v.id, { curtido: false, total: v.curtidasIniciais }])),
  );

  const ativo = VIDEOS.find((v) => v.id === ativoId)!;
  const curtidaAtiva = curtidas[ativoId];

  function toggleCurtida() {
    setCurtidas((prev) => {
      const atual = prev[ativoId];
      return {
        ...prev,
        [ativoId]: { curtido: !atual.curtido, total: atual.total + (atual.curtido ? -1 : 1) },
      };
    });
  }

  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      <div className="relative overflow-hidden rounded-2xl bg-ink-900">
        <img src={videoImage(ativo)} alt="" className="aspect-[9/16] w-full object-cover opacity-90" />
        {ativo.isCorteRadioTv ? (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-white">
            <RadioTvIcon width={13} height={13} />
            {ativo.origem}
          </span>
        ) : (
          <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-white">
            {ativo.origem}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 to-transparent p-4 pt-10">
          <div className="min-w-0 text-white">
            <p className="font-display text-base font-semibold leading-snug">{ativo.titulo}</p>
            <p className="mt-1 font-sans text-xs text-white/80">{ativo.descricao}</p>
          </div>
          <button
            type="button"
            onClick={toggleCurtida}
            aria-pressed={curtidaAtiva.curtido}
            className="flex shrink-0 flex-col items-center gap-1 text-white"
          >
            <HeartIcon
              filled={curtidaAtiva.curtido}
              width={28}
              height={28}
              className={curtidaAtiva.curtido ? 'text-brand-400' : 'text-white'}
            />
            <span className="font-mono text-[11px]">{curtidaAtiva.total}</span>
          </button>
        </div>
      </div>

      <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4">
        {VIDEOS.map((video) => (
          <button
            key={video.id}
            type="button"
            onClick={() => setAtivoId(video.id)}
            className={
              'relative w-24 shrink-0 overflow-hidden rounded-xl ring-2 transition-all ' +
              (video.id === ativoId ? 'ring-brand-500' : 'ring-transparent')
            }
          >
            <img src={videoImage(video)} alt="" className="aspect-[9/16] w-full object-cover" />
            {video.isCorteRadioTv ? (
              <span className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white">
                <RadioTvIcon width={11} height={11} />
              </span>
            ) : null}
            <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/70 to-transparent px-1.5 pb-1 pt-4 text-left font-sans text-[10px] text-white">
              {video.titulo}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
