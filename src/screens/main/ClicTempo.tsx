import { SunIcon } from '../../components/icons';
import { CARDS_CLICTEMPO, CLIMA_ATUAL } from '../../data/clictempo';

export function ClicTempo() {
  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      <div className="rounded-2xl bg-gradient-to-br from-ink-900 to-ink-700 p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wide text-ink-300">{CLIMA_ATUAL.cidade}</p>
            <p className="font-display text-5xl font-bold">{CLIMA_ATUAL.temperatura}°</p>
            <p className="font-sans text-sm text-ink-100">{CLIMA_ATUAL.condicao}</p>
          </div>
          <SunIcon width={56} height={56} className="text-prenda-400" />
        </div>
        <div className="mt-4 flex gap-4 border-t border-white/10 pt-3 font-sans text-xs text-ink-200">
          <span>Sensação {CLIMA_ATUAL.sensacao}°</span>
          <span>Mín {CLIMA_ATUAL.minima}°</span>
          <span>Máx {CLIMA_ATUAL.maxima}°</span>
        </div>
      </div>

      {CARDS_CLICTEMPO.map((card) => (
        <div key={card.id} className="rounded-2xl bg-paper-0 p-4 shadow-sm ring-1 ring-ink-100/50">
          <p className="flex items-center gap-2 font-display text-sm font-semibold text-ink-900">
            <span className="text-lg">{card.icone}</span>
            {card.titulo}
          </p>
          <p className="mt-1 font-sans text-sm text-ink-500">{card.texto}</p>
        </div>
      ))}
    </div>
  );
}
