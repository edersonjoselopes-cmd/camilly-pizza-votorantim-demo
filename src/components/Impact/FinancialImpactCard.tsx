import { useState } from 'react';
import { Calculator, RotateCcw, TrendingUp, Users } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/camillyData';
import { formatCurrencyNoCents } from '../../utils/scheduleUtils';

export function FinancialImpactCard() {
  const {
    monthlyLeadsLost,
    conversionRate,
    defaultTicket,
    defaultResponseRate,
  } = BUSINESS_INFO.financialBaseline;

  const [ticketMedio, setTicketMedio] = useState(defaultTicket);
  const [responseRate, setResponseRate] = useState(defaultResponseRate);

  const exactRecoveredBookings =
    monthlyLeadsLost * (responseRate / 100) * conversionRate;
  const recoveredBookings = Math.round(exactRecoveredBookings);
  const monthlyRevenue = Math.round(exactRecoveredBookings * ticketMedio);
  const annualRevenue = monthlyRevenue * 12;

  const isDefault =
    ticketMedio === defaultTicket && responseRate === defaultResponseRate;

  const applyPreset = (ticket: number, rate: number) => {
    setTicketMedio(ticket);
    setResponseRate(rate);
  };

  return (
    <section
      id="impacto-financeiro"
      aria-label="Impacto financeiro estimado para Camilly Pizza Votorantim"
      className="scroll-mt-24 rounded-2xl border border-border-warm bg-surface p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-warm pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-0.5 text-xs font-bold text-success">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Simulação Financeira ao Vivo
          </span>
          <h2 className="mt-2 font-display text-xl font-extrabold text-ink sm:text-2xl">
            Impacto Estimado para {BUSINESS_INFO.name}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Ajuste o ticket médio e a taxa de cobertura do Assistente IA para projetar a
            receita recuperada de contatos que hoje esfriam sem resposta rápida.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => applyPreset(110, 70)}
            className="rounded-lg border border-border-warm bg-canvas px-2.5 py-1.5 text-xs font-medium text-ink hover:border-brand/40"
          >
            Conservador (70%)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(defaultTicket, defaultResponseRate)}
            className="rounded-lg border border-success/40 bg-success-soft px-2.5 py-1.5 text-xs font-semibold text-success"
          >
            Auditoria Camilly (100%)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(135, 100)}
            className="rounded-lg border border-border-warm bg-canvas px-2.5 py-1.5 text-xs font-medium text-ink hover:border-brand/40"
          >
            Foco em Combos (R$ 135)
          </button>
          {!isDefault && (
            <button
              type="button"
              onClick={() => applyPreset(defaultTicket, defaultResponseRate)}
              aria-label="Restaurar valores da auditoria"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-ink-muted hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restaurar</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 rounded-xl border border-border-warm bg-canvas p-4 sm:p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="slider-ticket-medio"
                className="text-sm font-bold text-ink"
              >
                Ticket Médio por Pedido
              </label>
              <span className="font-mono text-base font-extrabold text-brand tabular-nums">
                {formatCurrencyNoCents(ticketMedio)}
              </span>
            </div>
            <input
              id="slider-ticket-medio"
              type="range"
              min={50}
              max={220}
              step={5}
              value={ticketMedio}
              onChange={(e) => setTicketMedio(Number(e.target.value))}
              className="mt-2 h-2 w-full accent-[#C83223]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-ink-soft tabular-nums">
              <span>R$ 50 (1 pizza)</span>
              <span>R$ 110 (padrão)</span>
              <span>R$ 220 (kits)</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="slider-response-rate"
                className="text-sm font-bold text-ink"
              >
                Taxa de Resposta Automática IA
              </label>
              <span className="font-mono text-base font-extrabold text-wa-header tabular-nums">
                {responseRate}%
              </span>
            </div>
            <input
              id="slider-response-rate"
              type="range"
              min={30}
              max={100}
              step={5}
              value={responseRate}
              onChange={(e) => setResponseRate(Number(e.target.value))}
              className="mt-2 h-2 w-full accent-[#075E54]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-ink-soft tabular-nums">
              <span>30%</span>
              <span>65%</span>
              <span>100% (24/7 em &lt;15s)</span>
            </div>
          </div>

          <div className="rounded-xl border border-border-warm bg-surface p-3 text-xs text-ink-muted">
            <strong className="text-ink">Premissa da auditoria:</strong> ~
            {monthlyLeadsLost} contatos/mês chegam no WhatsApp ou fora do horário sem
            retorno imediato, gerando cerca de{' '}
            <strong className="text-ink">
              {BUSINESS_INFO.financialBaseline.lostBookingsPerMonth} pedidos perdidos/mês
            </strong>{' '}
            (conversão base de 35%).
          </div>
        </div>

        {/* Outputs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          <div className="flex flex-col justify-between rounded-xl border border-success/30 bg-success-soft/45 p-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-success uppercase">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                Receita Recuperável / Mês
              </span>
              <p className="mt-2 font-display text-3xl font-extrabold text-ink tabular-nums sm:text-4xl">
                {formatCurrencyNoCents(monthlyRevenue)}
                <span className="text-base font-semibold text-ink-muted">/mês</span>
              </p>
            </div>
            <p className="mt-3 text-xs text-ink-muted">
              Fluxo direto de caixa evitando abandono nos horários de pico e
              pré-agendando fora do expediente.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-border-warm bg-canvas p-5">
            <div>
              <span className="text-xs font-bold text-ink-muted uppercase">
                Projeção Anual Acumulada
              </span>
              <p className="mt-2 font-display text-3xl font-extrabold text-brand tabular-nums sm:text-4xl">
                {formatCurrencyNoCents(annualRevenue)}
                <span className="text-base font-semibold text-ink-muted">/ano</span>
              </p>
            </div>
            <p className="mt-3 text-xs text-ink-muted">
              Equivalente a{' '}
              <strong className="text-ink">12 meses</strong> de operação contínua sem
              aumentar verba de anúncios.
            </p>
          </div>

          <div className="sm:col-span-2 rounded-xl border border-border-warm bg-canvas p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-wa-header/10 text-wa-header">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink-muted">
                    Contatos Perdidos Mapeados vs. Pedidos Recuperados
                  </p>
                  <p className="font-display text-base font-bold text-ink tabular-nums">
                    ~{recoveredBookings} pedidos recuperados/mês{' '}
                    <span className="text-xs font-normal text-ink-muted">
                      (de {monthlyLeadsLost} contatos/mês)
                    </span>
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[11px] font-semibold text-ink-muted">
                  Cobertura ativa
                </span>
                <p className="font-mono text-sm font-bold text-wa-header tabular-nums">
                  {responseRate}% dos leads atendidos em &lt; 15s
                </p>
              </div>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-surface-subtle">
              <div
                className="h-full rounded-full bg-wa-header transition-all duration-300"
                style={{ width: `${Math.min(100, (recoveredBookings / monthlyLeadsLost) * 100 * 2.4)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
