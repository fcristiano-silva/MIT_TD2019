import { useState } from 'react';
import { ExpandableCard } from '../../components/ExpandableCard';
import { ChevronDownIcon } from '../../components/icons';
import { Pill } from '../../components/Pill';
import { ToggleSwitch } from '../../components/ToggleSwitch';
import {
  EDITORIAS,
  HEADLINES,
  LIVEBLOG_TITULO,
  LIVEBLOG_UPDATES,
  PROGRAMA_FAVORITO,
  VISOES_CONFRONTADAS,
  headlineImage,
  type Editoria,
} from '../../data/noticias';

type TimeCoracao = 'gremio' | 'inter' | 'neutro';

const TIME_INFO: Record<TimeCoracao, { label: string; inicial: string; bg: string; text: string; ring: string }> = {
  gremio: { label: 'Grêmio', inicial: 'G', bg: 'bg-gremio-500', text: 'text-white', ring: 'ring-gremio-500' },
  inter: { label: 'Inter', inicial: 'I', bg: 'bg-inter-500', text: 'text-white', ring: 'ring-inter-500' },
  neutro: { label: 'Neutro', inicial: 'N', bg: 'bg-ink-500', text: 'text-white', ring: 'ring-ink-500' },
};

export function Noticias() {
  const [editoria, setEditoria] = useState<Editoria>('politica');
  const [liveblogAberto, setLiveblogAberto] = useState(false);
  const [modoApenasFatos, setModoApenasFatos] = useState(false);
  const [meuTime, setMeuTime] = useState<TimeCoracao>('neutro');
  const [favoritoAtivo, setFavoritoAtivo] = useState(true);

  const headlines = HEADLINES.filter((h) => h.editoria === editoria);

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* Liveblog */}
      <div className="bg-brand-500 text-white">
        <button
          type="button"
          onClick={() => setLiveblogAberto((prev) => !prev)}
          aria-expanded={liveblogAberto}
          className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left"
        >
          <span className="flex items-center gap-2 font-sans text-sm font-semibold">
            <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
            AO VIVO · {LIVEBLOG_TITULO}
          </span>
          <ChevronDownIcon className={'shrink-0 transition-transform ' + (liveblogAberto ? 'rotate-180' : '')} width={18} height={18} />
        </button>
        {liveblogAberto ? (
          <ol className="space-y-2 border-t border-white/20 px-4 py-3">
            {LIVEBLOG_UPDATES.map((update) => (
              <li key={update.id} className="flex gap-2 font-sans text-xs">
                <span className="shrink-0 font-mono text-white/70">{update.horario}</span>
                <span>{update.texto}</span>
              </li>
            ))}
          </ol>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 px-4">
        {/* Sub-abas */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
          {EDITORIAS.map((e) => (
            <Pill key={e.id} active={editoria === e.id} onClick={() => setEditoria(e.id)}>
              {e.label}
            </Pill>
          ))}
        </div>

        {editoria === 'politica' && (
          <>
            <div className="rounded-2xl bg-paper-0 p-4 shadow-sm ring-1 ring-ink-100/50">
              <p className="font-display text-base font-semibold text-ink-900">Visões Confrontadas</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {VISOES_CONFRONTADAS.map((opiniao) => (
                  <details key={opiniao.lado} className="group rounded-xl bg-paper-100 p-3">
                    <summary className="cursor-pointer list-none font-sans text-xs font-semibold leading-snug text-ink-900">
                      {opiniao.linha}
                    </summary>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-ink-700">{opiniao.texto}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-paper-0 p-4 shadow-sm ring-1 ring-ink-100/50">
              <span>
                <span className="block font-sans text-sm font-medium text-ink-900">Modo Apenas Fatos</span>
                <span className="block font-sans text-xs text-ink-500">Prioriza cobertura factual, sem opinião.</span>
              </span>
              <ToggleSwitch
                checked={modoApenasFatos}
                onChange={() => setModoApenasFatos((prev) => !prev)}
                label="Modo Apenas Fatos"
              />
            </div>
          </>
        )}

        {editoria === 'esportes' && (
          <>
            <div>
              <p className="mb-2 font-sans text-sm font-medium text-ink-700">Modo Meu Time</p>
              <div className="flex gap-2">
                {(Object.keys(TIME_INFO) as TimeCoracao[]).map((time) => (
                  <Pill
                    key={time}
                    active={meuTime === time}
                    onClick={() => setMeuTime(time)}
                    activeClassName={TIME_INFO[time].bg + ' ' + TIME_INFO[time].text}
                  >
                    {TIME_INFO[time].inicial} · {TIME_INFO[time].label}
                  </Pill>
                ))}
              </div>
            </div>

            <div className={'rounded-2xl p-4 text-white ' + TIME_INFO[meuTime].bg}>
              <p className="font-mono text-[11px] uppercase tracking-wide text-white/70">Meu Time</p>
              <p className="mt-1 font-display text-lg font-bold">
                {meuTime === 'neutro' ? 'Acompanhando o futebol gaúcho, sem lado' : `Tudo sobre o ${TIME_INFO[meuTime].label}`}
              </p>
              <p className="mt-1 font-sans text-xs text-white/80">
                {meuTime === 'gremio' && 'Próximo jogo: clássico Gre-Nal, domingo às 16h na Arena.'}
                {meuTime === 'inter' && 'Próximo jogo: clássico Gre-Nal, domingo às 16h no Beira-Rio.'}
                {meuTime === 'neutro' && 'Escolha Grêmio ou Inter para personalizar sua cobertura.'}
              </p>
            </div>
          </>
        )}

        {/* Notificação de programa favorito */}
        <div className="flex items-center justify-between rounded-2xl bg-paper-0 p-4 shadow-sm ring-1 ring-ink-100/50">
          <span>
            <span className="block font-sans text-sm font-medium text-ink-900">Avisar sobre {PROGRAMA_FAVORITO.nome}</span>
            <span className="block font-sans text-xs text-ink-500">{PROGRAMA_FAVORITO.horario}</span>
          </span>
          <ToggleSwitch
            checked={favoritoAtivo}
            onChange={() => setFavoritoAtivo((prev) => !prev)}
            label={`Avisar sobre ${PROGRAMA_FAVORITO.nome}`}
          />
        </div>

        {/* Lista de manchetes */}
        <div className="space-y-3">
          {headlines.map((headline) => (
            <ExpandableCard
              key={headline.id}
              title={headline.titulo}
              subtitle={`${headline.fonte} · há ${headline.minutosAtras} min`}
            >
              <div className="flex gap-3">
                <img src={headlineImage(headline)} alt="" className="h-16 w-16 shrink-0 rounded-lg object-cover" />
                <div className="flex flex-col gap-2">
                  {headline.time ? (
                    <span
                      className={
                        'inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ' +
                        TIME_INFO[headline.time].bg +
                        ' ' +
                        TIME_INFO[headline.time].text
                      }
                    >
                      {TIME_INFO[headline.time].inicial}
                    </span>
                  ) : null}
                  <p>{headline.lide}</p>
                </div>
              </div>
            </ExpandableCard>
          ))}
        </div>
      </div>
    </div>
  );
}
