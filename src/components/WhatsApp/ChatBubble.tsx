import { CheckCheck, Clock, Lock, Receipt } from 'lucide-react';
import { Booking, ChatMessage, MenuItem } from '../../types/demo';
import {
  formatCurrency,
  getSlotOccupancy,
  getUpcomingDays,
  TIME_SLOTS,
} from '../../utils/scheduleUtils';
import { useState } from 'react';

interface ChatBubbleProps {
  message: ChatMessage;
  bookings: Booking[];
  onQuickAction: (label: string, value: string) => void;
  onSelectMenuItem: (item: MenuItem) => void;
  onSelectSlot: (dateKey: string, dateLabel: string, timeSlot: string) => void;
}

function renderFormattedText(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*[^*]+\*)/g);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, partIdx) => {
          if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
            return (
              <strong key={partIdx} className="font-semibold text-ink">
                {part.slice(1, -1)}
              </strong>
            );
          }
          return <span key={partIdx}>{part}</span>;
        })}
      </p>
    );
  });
}

function InlineSlotPicker({
  bookings,
  onSelectSlot,
}: {
  bookings: Booking[];
  onSelectSlot: (dateKey: string, dateLabel: string, timeSlot: string) => void;
}) {
  const days = getUpcomingDays(5);
  const firstOpen = days.find((d) => !d.isClosed) ?? days[0];
  const [activeDayKey, setActiveDayKey] = useState(firstOpen.dateKey);
  const activeDay = days.find((d) => d.dateKey === activeDayKey) ?? firstOpen;

  return (
    <div className="mt-2.5 rounded-xl border border-border-warm bg-canvas p-2.5">
      <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-ink-muted">
        <span>Selecione o dia e janela de forno</span>
        <span className="text-wa-header">18:30–23:00</span>
      </div>

      {/* Days */}
      <div className="grid grid-cols-5 gap-1">
        {days.map((day) => {
          const isSelected = day.dateKey === activeDay.dateKey;
          return (
            <button
              key={day.dateKey}
              type="button"
              onClick={() => setActiveDayKey(day.dateKey)}
              className={`rounded-lg border px-1.5 py-1.5 text-center text-[11px] transition-colors ${
                day.isClosed
                  ? isSelected
                    ? 'border-ink-soft/40 bg-surface-subtle text-ink-muted'
                    : 'border-border-warm bg-surface-subtle/60 text-ink-soft'
                  : isSelected
                    ? 'border-wa-header bg-wa-header text-white'
                    : 'border-border-warm bg-surface text-ink hover:border-wa-header/50'
              }`}
            >
              <div className="font-semibold">{day.shortWeekday}</div>
              <div className="tabular-nums opacity-90">{day.dayNumber}</div>
            </button>
          );
        })}
      </div>

      {/* Slots or Closed Warning */}
      {activeDay.isClosed ? (
        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-warning/30 bg-warning-soft/70 p-2 text-xs text-warning">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            <strong>Terça-feira fechado.</strong> Escolha quarta-feira ou outro dia
            aberto acima para pré-agendar seu pedido.
          </span>
        </div>
      ) : (
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {TIME_SLOTS.map((slot) => {
            const occ = getSlotOccupancy(bookings, activeDay.dateKey, slot.time);
            const isFull = occ >= slot.capacity;
            return (
              <button
                key={slot.time}
                type="button"
                disabled={isFull}
                onClick={() =>
                  onSelectSlot(activeDay.dateKey, activeDay.label, slot.time)
                }
                className={`flex flex-col items-center rounded-lg border px-2 py-1.5 text-xs transition-colors tabular-nums ${
                  isFull
                    ? 'border-border-warm bg-surface-subtle text-ink-soft line-through opacity-60'
                    : 'border-border-warm bg-surface font-semibold text-ink hover:border-wa-header hover:bg-wa-bubble-out/40'
                }`}
              >
                <span>{slot.time}</span>
                <span className="text-[10px] font-normal text-ink-muted">
                  {isFull ? 'Lotado' : `${slot.capacity - occ} vagas`}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ChatBubble({
  message,
  bookings,
  onQuickAction,
  onSelectMenuItem,
  onSelectSlot,
}: ChatBubbleProps) {
  const isUser = message.sender === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`relative max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed shadow-xs sm:max-w-[82%] ${
          isUser
            ? 'rounded-tr-xs bg-wa-bubble-out text-ink'
            : 'rounded-tl-xs border border-black/5 bg-surface text-ink'
        }`}
      >
        {!isUser && message.tag && (
          <div className="mb-1 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-wa-header/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-wa-header uppercase">
              {message.tag}
            </span>
          </div>
        )}

        <div className="text-ink">{renderFormattedText(message.text)}</div>

        {/* Menu Preview Cards */}
        {message.menuPreview && message.menuPreview.length > 0 && (
          <div className="mt-2.5 space-y-1.5">
            {message.menuPreview.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectMenuItem(item)}
                className="flex w-full items-start justify-between gap-2 rounded-xl border border-border-warm bg-canvas p-2.5 text-left transition-colors hover:border-brand/50 hover:bg-brand-soft/40"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold text-ink">{item.name}</span>
                    {item.badge && (
                      <span className="rounded bg-brand/10 px-1.5 py-0.5 text-[10px] font-semibold text-brand">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] text-ink-muted">{item.description}</p>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold text-wa-header tabular-nums">
                  {formatCurrency(item.price)}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Inline Smart Slot Picker */}
        {message.showSlotPicker && (
          <InlineSlotPicker bookings={bookings} onSelectSlot={onSelectSlot} />
        )}

        {/* Booking Receipt Card */}
        {message.bookingReceipt && (
          <div className="mt-2.5 rounded-xl border border-success/30 bg-success-soft/45 p-3">
            <div className="flex items-center justify-between border-b border-success/20 pb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-success">
                <Receipt className="h-3.5 w-3.5" aria-hidden="true" />
                Comprovante {message.bookingReceipt.protocol}
              </span>
              <span className="rounded-full bg-success px-2 py-0.5 text-[10px] font-semibold text-white">
                Confirmado
              </span>
            </div>
            <dl className="mt-2 space-y-1 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-ink-muted">Pedido:</dt>
                <dd className="text-right font-semibold text-ink">
                  {message.bookingReceipt.itemsSummary}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-ink-muted">Entrega:</dt>
                <dd className="text-right text-ink">
                  {message.bookingReceipt.neighborhood} (
                  {formatCurrency(message.bookingReceipt.deliveryFee)})
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-ink-muted">Agenda:</dt>
                <dd className="inline-flex items-center gap-1 font-semibold text-ink tabular-nums">
                  <Clock className="h-3 w-3 text-wa-header" aria-hidden="true" />
                  {message.bookingReceipt.dateLabel} · {message.bookingReceipt.timeSlot}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-t border-success/20 pt-1.5">
                <dt className="font-semibold text-ink">Total ({message.bookingReceipt.paymentMethod}):</dt>
                <dd className="font-mono font-bold text-success tabular-nums">
                  {formatCurrency(message.bookingReceipt.total)}
                </dd>
              </div>
            </dl>
          </div>
        )}

        {/* Quick Actions */}
        {message.quickActions && message.quickActions.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {message.quickActions.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={() => onQuickAction(action.label, action.value)}
                className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${
                  action.variant === 'primary'
                    ? 'border-wa-header bg-wa-header text-white hover:bg-wa-header/90'
                    : action.variant === 'warning'
                      ? 'border-warning/40 bg-warning-soft text-warning hover:bg-warning/15'
                      : 'border-border-warm bg-canvas text-ink hover:border-wa-header/50 hover:bg-wa-bubble-out/30'
                }`}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}

        {/* Footer timestamp & checks */}
        <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-ink-soft tabular-nums">
          <span>{message.timestamp}</span>
          {isUser && (
            <CheckCheck
              className="h-3.5 w-3.5 text-[#53BDEB]"
              aria-label="Mensagem lida"
            />
          )}
        </div>
      </div>
    </div>
  );
}
