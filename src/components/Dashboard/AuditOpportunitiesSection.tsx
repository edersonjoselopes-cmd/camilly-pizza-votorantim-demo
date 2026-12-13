import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Play,
  Send,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { BUSINESS_INFO } from '../../data/camillyData';
import { formatCurrency } from '../../utils/scheduleUtils';

export function AuditOpportunitiesSection() {
  const {
    triggerScenario,
    npsAlerts,
    resolveNpsAlert,
    inactiveCustomers,
    reactivationDispatched,
    triggerReactivationBatch,
  } = useDemo();

  const priorityStyles = {
    Crítico: 'bg-brand-soft text-brand border-brand/30',
    Alto: 'bg-warning-soft text-warning border-warning/30',
    Médio: 'bg-wa-header/10 text-wa-header border-wa-header/25',
  };

  return (
    <div className="space-y-4">
      {/* Audit Overview + 3 Opportunities */}
      <section
        aria-label="Diagnóstico e oportunidades da auditoria"
        className="rounded-2xl border border-border-warm bg-surface p-4 shadow-xs sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-warm pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-brand" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-ink">
                Auditoria Digital — {BUSINESS_INFO.name}
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-ink-muted">
              Pontos fortes reconhecidos e os 3 gargalos resolvidos por esta demo
            </p>
          </div>
          <div className="rounded-xl border border-success/30 bg-success-soft px-3 py-1.5 text-right">
            <span className="block text-[10px] font-semibold text-success uppercase">
              Score da Auditoria
            </span>
            <span className="font-display text-lg font-extrabold text-success tabular-nums">
              {BUSINESS_INFO.auditScore}/100
            </span>
          </div>
        </div>

        {/* Strengths & Frictions */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-success/25 bg-success-soft/35 p-3">
            <h4 className="text-xs font-bold text-success uppercase">
              Forças da Marca (Valorizadas no Atendimento)
            </h4>
            <ul className="mt-2 space-y-1.5">
              {BUSINESS_INFO.strengths.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-ink">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-warning/25 bg-warning-soft/35 p-3">
            <h4 className="text-xs font-bold text-warning uppercase">
              Pontos de Atrito Identificados
            </h4>
            <ul className="mt-2 space-y-1.5">
              {BUSINESS_INFO.frictions.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-ink">
                  <AlertTriangle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3 Critical Opportunities */}
        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {BUSINESS_INFO.opportunities.map((opp, idx) => (
            <div
              key={opp.id}
              className="flex flex-col justify-between rounded-xl border border-border-warm bg-canvas p-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${priorityStyles[opp.priority]}`}
                  >
                    {idx + 1}. {opp.priority}
                  </span>
                </div>
                <h4 className="mt-2 text-xs font-bold text-ink">{opp.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {opp.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  triggerScenario(
                    opp.scenarioKey,
                    `Quero testar a solução: ${opp.title}`
                  )
                }
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-border-warm bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand"
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Simular no WhatsApp</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Live Modules: Reactivation + NPS Containment */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Reactivation List */}
        <section
          aria-label="Reativação automática de clientes inativos"
          className="rounded-2xl border border-border-warm bg-surface p-4 shadow-xs sm:p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-ink">
                <Users className="h-4 w-4 text-brand" aria-hidden="true" />
                Reativação de Inativos (&gt;20 dias)
              </h3>
              <p className="mt-0.5 text-xs text-ink-muted">
                Campanha automática para aquecer segundas e quartas-feiras
              </p>
            </div>

            <button
              type="button"
              disabled={reactivationDispatched}
              onClick={triggerReactivationBatch}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-default disabled:bg-success"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {reactivationDispatched
                  ? 'Cupons enviados!'
                  : 'Disparar cupom R$ 15 OFF'}
              </span>
            </button>
          </div>

          <ul className="mt-3 space-y-2">
            {inactiveCustomers.map((customer) => (
              <li
                key={customer.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-border-warm bg-canvas/70 px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-ink">
                    {customer.name}{' '}
                    <span className="font-mono text-[11px] font-normal text-ink-soft">
                      ({customer.daysInactive} dias sem pedir)
                    </span>
                  </p>
                  <p className="truncate text-[11px] text-ink-muted">
                    Favorita: {customer.favoritePizza} · Último:{' '}
                    {formatCurrency(customer.lastOrderValue)}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    customer.status === 'enviado'
                      ? 'bg-success-soft text-success'
                      : 'bg-warning-soft text-warning'
                  }`}
                >
                  {customer.status === 'enviado' ? 'Cupom enviado' : 'Elegível'}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* NPS Containment Filter */}
        <section
          aria-label="Filtro NPS e contenção de reputação no Google"
          className="rounded-2xl border border-border-warm bg-surface p-4 shadow-xs sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-ink">
                <ShieldAlert className="h-4 w-4 text-wa-header" aria-hidden="true" />
                Filtro NPS Pós-Entrega (Proteção 4.7 ★)
              </h3>
              <p className="mt-0.5 text-xs text-ink-muted">
                Retém críticas de horário de pico internamente e envia promotores ao Google
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                triggerScenario('scenario_nps', 'Quero testar o filtro NPS pós-entrega')
              }
              className="rounded-lg border border-border-warm bg-surface-subtle px-2.5 py-1 text-xs font-semibold text-ink hover:border-wa-header hover:text-wa-header"
            >
              Simular NPS
            </button>
          </div>

          <ul className="mt-3 space-y-2">
            {npsAlerts.map((alert) => {
              const isLow = alert.score <= 7;
              return (
                <li
                  key={alert.id}
                  className={`rounded-xl border p-3 text-xs ${
                    !alert.resolved && isLow
                      ? 'border-brand/40 bg-brand-soft/45'
                      : 'border-border-warm bg-canvas/70'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                          isLow
                            ? 'bg-warning-soft text-warning'
                            : 'bg-success-soft text-success'
                        }`}
                      >
                        Nota {alert.score}/10
                      </span>
                      <span className="font-bold text-ink">{alert.customerName}</span>
                    </div>
                    <span className="text-[11px] text-ink-soft">{alert.createdAt}</span>
                  </div>
                  <p className="mt-1 text-ink">"{alert.comment}"</p>
                  <p className="mt-1 text-[11px] font-medium text-wa-header">
                    {alert.actionTaken}
                  </p>
                  {!alert.resolved && (
                    <button
                      type="button"
                      onClick={() => resolveNpsAlert(alert.id)}
                      className="mt-2 rounded-lg bg-ink px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-ink/90"
                    >
                      Marcar tratativa concluída
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
