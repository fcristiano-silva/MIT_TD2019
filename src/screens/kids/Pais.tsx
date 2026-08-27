import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfileStore } from '../../store/useProfileStore';
import { AGENDA_KIDS, TEMPO_TELA_OPCOES } from '../../data/kids';

export function KidsPais() {
  const [tempoTela, setTempoTela] = useState<number>(60);
  const openSelector = useProfileStore((s) => s.openSelector);
  const navigate = useNavigate();

  function sairDoModoKids() {
    navigate('/');
    openSelector();
  }

  return (
    <div className="flex flex-col gap-4 px-4 py-4 font-kids">
      <p className="text-xl font-bold text-kids-ink">Área dos pais 🔒</p>

      <div className="rounded-3xl bg-white p-4 shadow-sm ring-2 ring-kids-sky-100">
        <p className="text-sm font-bold text-kids-ink">Agenda de eventos kids-friendly</p>
        <ul className="mt-3 space-y-2">
          {AGENDA_KIDS.map((evento) => (
            <li key={evento.id} className="flex items-center justify-between gap-2 text-xs text-kids-ink/80">
              <span className="font-semibold text-kids-ink">{evento.titulo}</span>
              <span className="shrink-0 text-right">
                {evento.data}
                <br />
                {evento.local}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl bg-white p-4 shadow-sm ring-2 ring-kids-sky-100">
        <p className="text-sm font-bold text-kids-ink">Tempo de tela diário</p>
        <div className="mt-3 flex gap-2">
          {TEMPO_TELA_OPCOES.map((minutos) => (
            <button
              key={minutos}
              type="button"
              onClick={() => setTempoTela(minutos)}
              aria-pressed={tempoTela === minutos}
              className={
                'flex-1 rounded-full py-2 text-sm font-bold transition-colors ' +
                (tempoTela === minutos ? 'bg-kids-sky-500 text-white' : 'bg-kids-sky-50 text-kids-ink/70')
              }
            >
              {minutos} min
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={sairDoModoKids}
        className="mt-2 w-full rounded-full border-2 border-kids-ink/20 py-3 text-sm font-bold text-kids-ink/80"
      >
        Sair do Modo Kids
      </button>
    </div>
  );
}
