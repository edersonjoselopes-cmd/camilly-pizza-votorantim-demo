import { useMemo, useState } from 'react';
import { ArrowRight, Filter, Search } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { SERVICE_LABELS } from '../../data/camillyData';
import { BookingStatus, ServiceType } from '../../types/demo';
import { formatCurrency } from '../../utils/scheduleUtils';

const STATUS_BADGES: Record<
  BookingStatus,
  { label: string; classes: string; next?: BookingStatus; nextLabel?: string }
> = {
  confirmado: {
    label: 'Confirmado',
    classes: 'bg-wa-header/10 text-wa-header border-wa-header/25',
    next: 'em_preparo',
    nextLabel: 'Iniciar forno',
  },
  em_preparo: {
    label: 'Em Preparo',
    classes: 'bg-warning-soft text-warning border-warning/30',
    next: 'saiu_entrega',
    nextLabel: 'Enviar entrega',
  },
  saiu_entrega: {
    label: 'Saiu p/ Entrega',
    classes: 'bg-brand-soft text-brand border-brand/25',
    next: 'concluido',
    nextLabel: 'Concluir',
  },
  concluido: {
    label: 'Concluído',
    classes: 'bg-success-soft text-success border-success/30',
  },
  cancelado: {
    label: 'Cancelado',
    classes: 'bg-surface-subtle text-ink-soft border-border-warm',
  },
};

export function BookingsQueue() {
  const { bookings, updateBookingStatus } = useDemo();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [serviceFilter, setServiceFilter] = useState<'all' | ServiceType>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (serviceFilter !== 'all' && b.serviceType !== serviceFilter) return false;
      if (!q) return true;
      return (
        b.customerName.toLowerCase().includes(q) ||
        b.protocol.toLowerCase().includes(q) ||
        b.neighborhood.toLowerCase().includes(q) ||
        b.itemsSummary.toLowerCase().includes(q)
      );
    });
  }, [bookings, search, statusFilter, serviceFilter]);

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setServiceFilter('all');
  };

  return (
    <section
      aria-label="Fila de agendamentos confirmados"
      className="rounded-2xl border border-border-warm bg-surface p-4 shadow-xs sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-bold text-ink">
            Fila de Agendamentos e Pedidos Confirmados
          </h3>
          <p className="text-xs text-ink-muted">
            Controle de janela de forno por horário para manter consistência no pico
          </p>
        </div>
        <span className="rounded-full bg-surface-subtle px-2.5 py-1 text-xs font-semibold text-ink tabular-nums">
          {filtered.length} de {bookings.length} registros
        </span>
      </div>

      {/* Filters */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-soft"
            aria-hidden="true"
          />
          <label htmlFor="booking-search" className="sr-only">
            Buscar por cliente, protocolo ou bairro
          </label>
          <input
            id="booking-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar cliente, #CPV ou bairro..."
            className="w-full rounded-xl border border-border-warm bg-canvas py-2 pr-3 pl-9 text-xs text-ink placeholder:text-ink-soft focus:border-brand focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="booking-status-filter" className="sr-only">
            Filtrar por status
          </label>
          <select
            id="booking-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | BookingStatus)}
            className="w-full rounded-xl border border-border-warm bg-canvas px-3 py-2 text-xs font-medium text-ink focus:border-brand focus:outline-none"
          >
            <option value="all">Todos os status</option>
            <option value="confirmado">Confirmado</option>
            <option value="em_preparo">Em Preparo</option>
            <option value="saiu_entrega">Saiu p/ Entrega</option>
            <option value="concluido">Concluído</option>
          </select>
        </div>

        <div>
          <label htmlFor="booking-service-filter" className="sr-only">
            Filtrar por tipo de serviço
          </label>
          <select
            id="booking-service-filter"
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value as 'all' | ServiceType)}
            className="w-full rounded-xl border border-border-warm bg-canvas px-3 py-2 text-xs font-medium text-ink focus:border-brand focus:outline-none"
          >
            <option value="all">Todas as categorias</option>
            {(Object.keys(SERVICE_LABELS) as ServiceType[]).map((key) => (
              <option key={key} value={key}>
                {SERVICE_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div
          role="status"
          className="mt-4 rounded-xl border border-dashed border-border-warm bg-canvas p-6 text-center"
        >
          <Filter className="mx-auto h-6 w-6 text-ink-soft" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-ink">
            Nenhum pedido encontrado com estes filtros
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Limpe os filtros para visualizar todos os agendamentos confirmados.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-hover"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-2.5">
          {filtered.map((booking) => {
            const st = STATUS_BADGES[booking.status];
            return (
              <div
                key={booking.id}
                className={`rounded-xl border p-3.5 transition-colors ${
                  booking.isNew
                    ? 'border-success bg-success-soft/35'
                    : 'border-border-warm bg-canvas/60'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-brand tabular-nums">
                        {booking.protocol}
                      </span>
                      <span className="text-sm font-bold text-ink">
                        {booking.customerName}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${st.classes}`}
                      >
                        {st.label}
                      </span>
                      {booking.isNew && (
                        <span className="rounded-full bg-success px-2 py-0.5 text-[10px] font-bold text-white">
                          Novo
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs font-medium text-ink">
                      {booking.itemsSummary}
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      {booking.dateLabel} às{' '}
                      <strong className="font-mono text-ink tabular-nums">
                        {booking.timeSlot}
                      </strong>{' '}
                      · {booking.neighborhood} · {booking.paymentMethod} ·{' '}
                      <span className="font-medium text-wa-header">{booking.origin}</span>
                    </p>
                    {booking.notes && (
                      <p className="mt-1 text-[11px] text-ink-soft italic">
                        {booking.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 self-center">
                    <span className="font-mono text-sm font-bold text-ink tabular-nums">
                      {formatCurrency(booking.total)}
                    </span>
                    {st.next && (
                      <button
                        type="button"
                        onClick={() => updateBookingStatus(booking.id, st.next!)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border-warm bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand"
                      >
                        <span>{st.nextLabel}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
