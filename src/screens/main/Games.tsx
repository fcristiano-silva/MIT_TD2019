import { useState } from 'react';
import { JOGOS_DO_DIA, STREAK_INICIAL, jogoImage } from '../../data/games';

export function Games() {
  const [streak, setStreak] = useState(STREAK_INICIAL);
  const hojeIndex = streak.length - 4;

  function marcarHoje() {
    setStreak((prev) => prev.map((dia, i) => (i === hojeIndex ? { ...dia, jogado: true } : dia)));
  }

  const diasSeguidos = (() => {
    let count = 0;
    let i = streak[hojeIndex].jogado ? hojeIndex : hojeIndex - 1;
    for (; i >= 0; i--) {
      if (streak[i].jogado) count++;
      else break;
    }
    return count;
  })();

  return (
    <div className="flex flex-col gap-5 px-4 py-4">
      <div className="rounded-2xl bg-paper-0 p-4 shadow-sm ring-1 ring-ink-100/50">
        <div className="flex items-center justify-between">
          <p className="font-display text-base font-semibold text-ink-900">Sua sequência</p>
          <span className="font-mono text-sm font-semibold text-brand-500">{diasSeguidos} dias 🔥</span>
        </div>
        <div className="mt-3 flex justify-between gap-1">
          {streak.map((dia, index) => {
            const isHoje = index === hojeIndex;
            return (
              <button
                key={index}
                type="button"
                disabled={!isHoje || dia.jogado}
                onClick={marcarHoje}
                className={
                  'flex h-11 w-11 flex-col items-center justify-center gap-0.5 rounded-full font-mono text-xs transition-colors ' +
                  (dia.jogado
                    ? 'bg-brand-500 text-white'
                    : isHoje
                      ? 'bg-brand-100 text-brand-500 ring-2 ring-brand-500'
                      : 'bg-paper-100 text-ink-300')
                }
              >
                {dia.label}
              </button>
            );
          })}
        </div>
        {!streak[hojeIndex].jogado ? (
          <p className="mt-3 font-sans text-xs text-ink-500">Toque no dia de hoje destacado para marcar como jogado.</p>
        ) : (
          <p className="mt-3 font-sans text-xs text-erva-600">Jogo de hoje registrado! Volte amanhã para manter a sequência.</p>
        )}
      </div>

      <div className="space-y-3">
        <p className="font-display text-base font-semibold text-ink-900">Jogos do dia</p>
        {JOGOS_DO_DIA.map((jogo) => (
          <article key={jogo.id} className="flex gap-3 rounded-2xl bg-paper-0 p-3 shadow-sm ring-1 ring-ink-100/50">
            <img src={jogoImage(jogo)} alt="" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
            <div>
              <p className="font-display text-sm font-semibold text-ink-900">{jogo.nome}</p>
              <p className="mt-0.5 font-sans text-xs text-ink-500">{jogo.descricao}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
