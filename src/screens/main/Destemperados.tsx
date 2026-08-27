import { useState } from 'react';
import { ChevronDownIcon } from '../../components/icons';
import { Pill } from '../../components/Pill';
import {
  DESTEMPERADOS_FILTROS,
  DESTEMPERADOS_ITEMS,
  destemperadosImage,
  type DestemperadosFiltro,
  type DestemperadosItem,
} from '../../data/destemperados';

function DestemperadosCard({ item }: { item: DestemperadosItem }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="overflow-hidden rounded-2xl bg-paper-0 shadow-sm ring-1 ring-ink-100/50">
      <img src={destemperadosImage(item)} alt="" className="h-40 w-full object-cover" />
      <button type="button" onClick={() => setOpen((prev) => !prev)} aria-expanded={open} className="block w-full p-4 text-left">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="inline-block rounded-full bg-erva-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-erva-600">
              {item.tag}
            </span>
            <p className="mt-1 font-display text-base font-semibold text-ink-900">{item.titulo}</p>
            <p className="mt-0.5 font-sans text-sm text-ink-500">{item.descricao}</p>
            <p className="mt-1 font-mono text-[11px] text-ink-300">{item.rodape}</p>
          </div>
          <ChevronDownIcon className={'mt-1 shrink-0 text-ink-500 transition-transform ' + (open ? 'rotate-180' : '')} width={20} height={20} />
        </div>
      </button>
      {open ? (
        <dl className="space-y-1.5 border-t border-ink-100 px-4 py-3 font-sans text-xs text-ink-700">
          <div className="flex gap-2">
            <dt className="shrink-0 font-medium text-ink-500">Endereço</dt>
            <dd>{item.detalhe.endereco}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="shrink-0 font-medium text-ink-500">Faixa de preço</dt>
            <dd>{item.detalhe.faixaPreco}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="shrink-0 font-medium text-prenda-600">Desconto Clube</dt>
            <dd className="font-medium text-prenda-600">{item.detalhe.descontoClube}</dd>
          </div>
        </dl>
      ) : null}
    </article>
  );
}

export function Destemperados() {
  const [filtro, setFiltro] = useState<DestemperadosFiltro>('dois');
  const itens = DESTEMPERADOS_ITEMS.filter((item) => item.filtro === filtro);

  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {DESTEMPERADOS_FILTROS.map((f) => (
          <Pill key={f.id} active={filtro === f.id} onClick={() => setFiltro(f.id)}>
            {f.label}
          </Pill>
        ))}
      </div>

      <div className="space-y-3">
        {itens.map((item) => (
          <DestemperadosCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
