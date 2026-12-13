import { CalendarCheck2, CheckCircle2, Clock, DollarSign } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { formatCurrency } from '../../utils/scheduleUtils';

export function KpiStrip() {
  const { metrics } = useDemo();

  const cards = [
    {
      label: 'Tempo Médio de Resposta',
      value: `${metrics.avgResponseSeconds}s`,
      helper: 'Meta < 12s · 24h por dia',
      icon: Clock,
      accent: 'text-wa-header bg-wa-header/10',
    },
    {
      label: 'Agendamentos / Pedidos Hoje',
      value: String(metrics.bookingsTodayCount),
      helper: 'Atualiza ao vivo via WhatsApp',
      icon: CalendarCheck2,
      accent: 'text-brand bg-brand-soft',
    },
    {
      label: 'Taxa de Confirmação IA',
      value: `${metrics.confirmationRate}%`,
      helper: 'Sem perda por demora no pico',
      icon: CheckCircle2,
      accent: 'text-success bg-success-soft',
    },
    {
      label: 'Receita Confirmada na Fila',
      value: formatCurrency(metrics.todayRevenue),
      helper: 'Pedidos + pré-agendamentos ativos',
      icon: DollarSign,
      accent: 'text-warning bg-warning-soft',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-2xl border border-border-warm bg-surface p-4 shadow-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-ink-muted">
                {card.label}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${card.accent}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-ink tabular-nums">
              {card.value}
            </p>
            <p className="mt-0.5 text-xs text-ink-soft">{card.helper}</p>
          </div>
        );
      })}
    </div>
  );
}
