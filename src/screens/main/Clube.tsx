import { Link } from 'react-router-dom';
import { ToggleSwitch } from '../../components/ToggleSwitch';
import { BENEFICIOS_CLUBE, CARD_VIP, PLANO_FAMILIA } from '../../data/clube';
import { useClubeStore } from '../../store/useClubeStore';

export function Clube() {
  const selecionados = useClubeStore((s) => s.selecionados);
  const toggleBeneficio = useClubeStore((s) => s.toggleBeneficio);
  const economia = useClubeStore((s) => s.economiaEstimada());

  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      {/* Calculadora central */}
      <div className="rounded-2xl bg-prenda-500 p-5 text-white">
        <p className="font-mono text-[11px] uppercase tracking-wide text-prenda-100">Economia estimada este mês</p>
        <p className="mt-1 font-display text-4xl font-bold">R$ {economia.toFixed(2).replace('.', ',')}</p>
        <p className="mt-1 font-sans text-xs text-prenda-100">Marque os benefícios que você usa para ver o quanto economiza.</p>
      </div>

      <div className="rounded-2xl bg-paper-0 p-2 shadow-sm ring-1 ring-ink-100/50">
        {BENEFICIOS_CLUBE.map((beneficio, index) => (
          <div
            key={beneficio.id}
            className={
              'flex items-center justify-between gap-3 p-3' +
              (index < BENEFICIOS_CLUBE.length - 1 ? ' border-b border-ink-100/70' : '')
            }
          >
            <div className="min-w-0">
              <p className="font-sans text-sm font-medium text-ink-900">{beneficio.nome}</p>
              <p className="font-sans text-xs text-ink-500">{beneficio.descricao}</p>
              <p className="mt-0.5 font-mono text-[11px] text-prenda-600">
                até R$ {beneficio.valorMensalEstimado.toFixed(2).replace('.', ',')}/mês
              </p>
            </div>
            <ToggleSwitch
              checked={!!selecionados[beneficio.id]}
              onChange={() => toggleBeneficio(beneficio.id)}
              label={beneficio.nome}
            />
          </div>
        ))}
      </div>

      {/* Benefícios integrados (QR Code) */}
      <Link
        to="/destemperados"
        className="flex items-center gap-4 rounded-2xl bg-paper-0 p-4 shadow-sm ring-1 ring-ink-100/50"
      >
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-white">
          <svg viewBox="0 0 24 24" width={32} height={32} fill="currentColor">
            <path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h-2zM19 15h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2z" />
          </svg>
        </div>
        <div>
          <p className="font-display text-sm font-semibold text-ink-900">Benefícios integrados</p>
          <p className="font-sans text-xs text-ink-500">
            Mostre o QR Code do app em parceiros Destemperados para aplicar seu desconto.
          </p>
        </div>
      </Link>

      {/* Acesso VIP */}
      <div className="rounded-2xl bg-ink-900 p-4 text-white">
        <p className="font-mono text-[11px] uppercase tracking-wide text-prenda-400">{CARD_VIP.titulo}</p>
        <p className="mt-1 font-sans text-sm text-ink-100">{CARD_VIP.descricao}</p>
      </div>

      {/* Plano família */}
      <div className="rounded-2xl border border-dashed border-ink-300 p-4">
        <p className="font-display text-sm font-semibold text-ink-900">{PLANO_FAMILIA.titulo}</p>
        <p className="mt-1 font-sans text-xs leading-relaxed text-ink-500">{PLANO_FAMILIA.descricao}</p>
      </div>
    </div>
  );
}
