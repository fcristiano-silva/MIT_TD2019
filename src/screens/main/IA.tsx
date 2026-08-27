import { AudioToggleButton } from '../../components/AudioToggleButton';
import { ExpandableCard } from '../../components/ExpandableCard';
import { POR_QUE_IMPORTA, RESUMO_EXECUTIVO } from '../../data/curadoria';

export function IA() {
  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      <div className="rounded-2xl bg-paper-0 p-4 shadow-sm ring-1 ring-ink-100/50">
        <p className="font-mono text-[11px] uppercase tracking-wide text-brand-500">Resumo executivo</p>
        <ul className="mt-3 space-y-3">
          {RESUMO_EXECUTIVO.map((bullet, index) => (
            <li key={bullet.id} className="flex gap-3 font-sans text-sm text-ink-700">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink-900 font-mono text-[10px] font-semibold text-white">
                {index + 1}
              </span>
              {bullet.texto}
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <AudioToggleButton label="Ouvir resumo do dia" playingLabel="Tocando resumo do dia…" />
        </div>
      </div>

      <ExpandableCard title={POR_QUE_IMPORTA.titulo} subtitle="Curadoria personalizada">
        {POR_QUE_IMPORTA.explicacao}
      </ExpandableCard>
    </div>
  );
}
