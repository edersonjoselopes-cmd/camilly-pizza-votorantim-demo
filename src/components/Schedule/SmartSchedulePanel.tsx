import {
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import {
  formatCurrency,
  getSlotOccupancy,
  getUpcomingDays,
  TIME_SLOTS,
} from '../../utils/scheduleUtils';
import { ServiceTriageSummary } from './ServiceTriageSummary';

export function SmartSchedulePanel() {
  const {
    bookings,
    selectedDateKey,
    setSelectedDateKey,
    triage,
    selectSlotFromChat,
    setViewMode,
  } = useDemo();

  const days = getUpcomingDays(7);
  const activeDay = days.find((d) => d.dateKey === selectedDateKey) ?? days[0];
  const canPickSlotFromPanel = triage.step === 'schedule';

  const dayBookings = bookings.filter(
    (b) => b.dateKey === activeDay.dateKey && b.status !== 'cancelado'
  );

  return (
    <aside
      aria-label="Agenda inteligente e fila de pedidos em tempo real"
      className="flex h-[670px] flex-col overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-warm px-4 py-3">
        <div>
          <h2 className="font-display text-base font-bold text-ink">
            Agenda Inteligente & Produção
          </h2>
          <p className="text-xs text-ink-muted">
            Sincronizada em tempo real com o WhatsApp IA
          </p>
        </div>
        <button
          type="button"
          onClick={() => setViewMode('management')}
          className="rounded-lg border border-border-warm bg-surface-subtle px-2.5 py-1 text-xs font-semibold text-ink transition-colors hover:border-brand/40 hover:text-brand"
        >
          Abrir Painel Gestão
        </button>
      </div>

      {/* Content */}
      <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto p-4">
        <ServiceTriageSummary triage={triage} />

        {/* Day Selector */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
              <Calendar className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              Disponibilidade da Semana
            </span>
            <span className="text-[11px] font-medium text-ink-muted">
              {activeDay.hoursLabel}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {days.map((day) => {
              const isSelected = day.dateKey === activeDay.dateKey;
              return (
                <button
                  key={day.dateKey}
                  type="button"
                  onClick={() => setSelectedDateKey(day.dateKey)}
                  className={`flex flex-col items-center rounded-xl border px-1 py-2 text-center transition-colors ${
                    day.isClosed
                      ? isSelected
                        ? 'border-warning/50 bg-warning-soft text-warning'
                        : 'border-border-warm bg-surface-subtle/70 text-ink-soft hover:bg-surface-subtle'
                      : isSelected
                        ? 'border-brand bg-brand text-white shadow-xs'
                        : 'border-border-warm bg-surface text-ink hover:border-brand/40'
                  }`}
                >
                  <span className="text-[10px] font-semibold uppercase">
                    {day.shortWeekday}
                  </span>
                  <span className="mt-0.5 text-xs font-bold tabular-nums">
                    {day.dayNumber}
                  </span>
                  <span
                    className={`mt-0.5 text-[9px] font-medium ${
                      isSelected ? 'text-white/90' : 'text-ink-soft'
                    }`}
                  >
                    {day.isClosed ? 'Fech.' : '18:30'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots Grid */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
              <Clock className="h-3.5 w-3.5 text-wa-header" aria-hidden="true" />
              Janelas de Entrega e Forno — {activeDay.label}
            </span>
            {canPickSlotFromPanel && !activeDay.isClosed && (
              <span className="rounded-full bg-wa-header/10 px-2 py-0.5 text-[10px] font-semibold text-wa-header">
                Clique em um horário para reservar
              </span>
            )}
          </div>

          {activeDay.isClosed ? (
            <div className="flex items-start gap-2.5 rounded-xl border border-warning/30 bg-warning-soft/60 p-3 text-xs text-warning">
              <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">Terça-feira: Pizzaria Fechada</p>
                <p className="mt-0.5 text-ink-muted">
                  O Assistente IA informa automaticamente este horário e direciona o
                  cliente para pré-agendamento na quarta-feira sem perder a venda.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => {
                const occ = getSlotOccupancy(bookings, activeDay.dateKey, slot.time);
                const available = Math.max(0, slot.capacity - occ);
                const isFull = available === 0;
                const ratio = occ / slot.capacity;

                return (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!canPickSlotFromPanel || isFull}
                    onClick={() => {
                      if (canPickSlotFromPanel && !isFull) {
                        selectSlotFromChat(activeDay.dateKey, activeDay.label, slot.time);
                      }
                    }}
                    className={`rounded-xl border p-2 text-left transition-all tabular-nums ${
                      isFull
                        ? 'border-border-warm bg-surface-subtle opacity-60'
                        : canPickSlotFromPanel
                          ? 'border-wa-header/40 bg-wa-bubble-out/25 hover:border-wa-header hover:bg-wa-bubble-out/50'
                          : 'border-border-warm bg-surface'
                    } disabled:cursor-default`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-ink">
                        {slot.time}
                      </span>
                      {slot.isPeak && (
                        <span
                          title="Horário de pico: controle de qualidade do forno"
                          className="inline-flex items-center gap-0.5 rounded bg-brand-soft px-1 py-0.5 text-[9px] font-bold text-brand"
                        >
                          <Flame className="h-2.5 w-2.5" aria-hidden="true" />
                          Pico
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[10px]">
                      <span className="text-ink-muted">
                        {isFull ? 'Lotado' : `${available} vagas`}
                      </span>
                      <span className="font-medium text-ink-soft">
                        {occ}/{slot.capacity}
                      </span>
                    </div>
                    <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-surface-subtle">
                      <div
                        className={`h-full rounded-full transition-all ${
                          ratio >= 0.85
                            ? 'bg-brand'
                            : ratio >= 0.5
                              ? 'bg-amber-star'
                              : 'bg-success'
                        }`}
                        style={{ width: `${Math.min(100, ratio * 100)}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Confirmed Bookings for Selected Day */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Confirmados na Agenda ({dayBookings.length})
            </span>
            <span className="text-[11px] text-ink-soft">Atualização instantânea</span>
          </div>

          {dayBookings.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border-warm bg-surface-subtle/40 p-4 text-center text-xs text-ink-muted">
              Nenhum pedido agendado para {activeDay.label} ainda. Simule um
              agendamento no WhatsApp ao lado para vê-lo aparecer aqui na hora.
            </div>
          ) : (
            <ul className="space-y-2">
              {dayBookings.map((booking) => (
                <li
                  key={booking.id}
                  className={`rounded-xl border p-3 transition-all ${
                    booking.isNew
                      ? 'border-success bg-success-soft/50 ring-2 ring-success/20'
                      : 'border-border-warm bg-canvas/70'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-brand tabular-nums">
                        {booking.timeSlot}
                      </span>
                      <span className="text-xs font-bold text-ink">
                        {booking.customerName}
                      </span>
                      {booking.isNew && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-success px-2 py-0.5 text-[10px] font-bold text-white">
                          <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                          Novo via IA
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs font-bold text-ink tabular-nums">
                      {formatCurrency(booking.total)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">{booking.itemsSummary}</p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-soft">
                    <span>
                      {booking.protocol} · {booking.neighborhood}
                    </span>
                    <span className="rounded bg-surface px-1.5 py-0.5 font-medium text-ink-muted ring-1 ring-border-warm">
                      {booking.origin}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </aside>
  );
}
