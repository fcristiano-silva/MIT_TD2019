import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AudioToggleButton } from '../../components/AudioToggleButton';
import { PauseIcon, PlayIcon } from '../../components/icons';
import { Pill } from '../../components/Pill';
import { RESUMO_EXECUTIVO } from '../../data/curadoria';
import { HOME_FEED_CARDS, PERIODOS, STORIES, homeCardImage, storyImage, type Periodo } from '../../data/home';
import { PROGRAMA_AO_VIVO } from '../../data/radio';
import { useClubeStore } from '../../store/useClubeStore';
import { useRadioStore } from '../../store/useRadioStore';

export function Home() {
  const [periodo, setPeriodo] = useState<Periodo>('manha');
  const periodoAtual = PERIODOS.find((p) => p.id === periodo)!;
  const cards = HOME_FEED_CARDS.filter((card) => card.periodo === periodo);
  const { isPlaying, toggle } = useRadioStore();
  const economia = useClubeStore((s) => s.economiaEstimada());

  return (
    <div className="flex flex-col gap-5 px-4 py-4">
      {/* Seletor de período */}
      <div>
        <div className="flex gap-2">
          {PERIODOS.map((p) => (
            <Pill key={p.id} active={periodo === p.id} onClick={() => setPeriodo(p.id)}>
              {p.label}
            </Pill>
          ))}
        </div>
        <p className="mt-2 font-sans text-sm text-ink-500">{periodoAtual.saudacao}</p>
      </div>

      {/* Stories */}
      <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4">
        {STORIES.map((story) => (
          <Link key={story.id} to={story.destino} className="flex w-16 shrink-0 flex-col items-center gap-1.5">
            <img
              src={storyImage(story)}
              alt={story.label}
              className="h-16 w-16 rounded-full object-cover ring-2 ring-brand-500 ring-offset-2"
            />
            <span className="text-center font-sans text-[11px] leading-tight text-ink-700">{story.label}</span>
          </Link>
        ))}
      </div>

      {/* No ar agora */}
      <div className="rounded-2xl bg-ink-900 p-4 text-white">
        <p className="font-mono text-[11px] uppercase tracking-wide text-brand-400">No ar agora</p>
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? 'Pausar rádio' : 'Tocar rádio'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500"
          >
            {isPlaying ? <PauseIcon width={20} height={20} /> : <PlayIcon width={20} height={20} />}
          </button>
          <div>
            <p className="font-display text-base font-semibold">{PROGRAMA_AO_VIVO.nome}</p>
            <p className="font-sans text-xs text-ink-300">
              {PROGRAMA_AO_VIVO.emissora} · {PROGRAMA_AO_VIVO.apresentador} · {PROGRAMA_AO_VIVO.horario}
            </p>
          </div>
        </div>
      </div>

      {/* Curadoria por IA */}
      <div className="rounded-2xl bg-paper-0 p-4 shadow-sm ring-1 ring-ink-100/50">
        <div className="flex items-center justify-between">
          <p className="font-display text-base font-semibold text-ink-900">O que importa agora</p>
          <Link to="/ia" className="font-mono text-[11px] uppercase tracking-wide text-brand-500">
            ver mais
          </Link>
        </div>
        <ul className="mt-3 space-y-2">
          {RESUMO_EXECUTIVO.map((bullet) => (
            <li key={bullet.id} className="flex gap-2 font-sans text-sm text-ink-700">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
              {bullet.texto}
            </li>
          ))}
        </ul>
        <div className="mt-3">
          <AudioToggleButton />
        </div>
      </div>

      {/* Cards de conteúdo do período */}
      <div className="space-y-3">
        {cards.map((card) => (
          <article key={card.id} className="flex gap-3 rounded-2xl bg-paper-0 p-3 shadow-sm ring-1 ring-ink-100/50">
            <img src={homeCardImage(card)} alt="" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
            <div className="min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-wide text-erva-600">{card.tag}</span>
              <p className="font-display text-sm font-semibold leading-snug text-ink-900">{card.titulo}</p>
              <p className="mt-0.5 line-clamp-2 font-sans text-xs text-ink-500">{card.descricao}</p>
              <p className="mt-1 font-mono text-[10px] text-ink-300">
                {card.fonte} · {card.tempo}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Destaque do Clube */}
      <Link
        to="/clube"
        className="rounded-2xl bg-prenda-100 p-4 ring-1 ring-prenda-400/40 transition-transform active:scale-[0.99]"
      >
        <p className="font-mono text-[11px] uppercase tracking-wide text-prenda-600">Clube de Assinantes</p>
        <p className="mt-1 font-display text-2xl font-bold text-ink-900">
          R$ {economia.toFixed(2).replace('.', ',')}
          <span className="text-sm font-sans font-normal text-ink-500"> / mês em economia estimada</span>
        </p>
        <p className="mt-1 font-sans text-xs text-ink-500">Toque para ver e ajustar seus benefícios.</p>
      </Link>
    </div>
  );
}
