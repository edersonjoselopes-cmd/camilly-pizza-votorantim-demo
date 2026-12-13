import { CheckCircle2, CircleDot, MapPin, PackageCheck, Ticket } from 'lucide-react';
import { SERVICE_LABELS } from '../../data/camillyData';
import { TriageState } from '../../types/demo';
import { formatCurrency } from '../../utils/scheduleUtils';

interface ServiceTriageSummaryProps {
  triage: TriageState;
}

export function ServiceTriageSummary({ triage }: ServiceTriageSummaryProps) {
  const stepIndex = (() => {
    switch (triage.step) {
      case 'idle':
        return 0;
      case 'service':
        return 1;
      case 'item':
      case 'neighborhood':
        return 2;
      case 'schedule':
      case 'customer':
      case 'payment':
        return 3;
      case 'done':
        return 4;
      default:
        return 0;
    }
  })();

  const steps = ['Serviço', 'Pedido & Frete', 'Data & Horário', 'Confirmado'];

  return (
    <div className="rounded-xl border border-border-warm bg-surface-subtle/60 p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-ink">
          Triagem ao vivo do atendimento
        </span>
        {triage.couponApplied && (
          <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-semibold text-success">
            <Ticket className="h-3 w-3" aria-hidden="true" />
            {triage.couponApplied} (-{formatCurrency(triage.discount ?? 0)})
          </span>
        )}
      </div>

      {/* Stepper */}
      <div className="grid grid-cols-4 gap-1.5">
        {steps.map((label, idx) => {
          const done = stepIndex > idx + 1 || (triage.step === 'done' && idx === 3);
          const active = stepIndex === idx + 1 && triage.step !== 'done';
          return (
            <div
              key={label}
              className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium ${
                done
                  ? 'border-success/30 bg-success-soft/70 text-success'
                  : active
                    ? 'border-brand/40 bg-brand-soft text-brand'
                    : 'border-border-warm bg-surface text-ink-soft'
              }`}
            >
              {done ? (
                <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
              ) : (
                <CircleDot className="h-3 w-3 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">{label}</span>
            </div>
          );
        })}
      </div>

      {/* Extracted context pills */}
      {(triage.serviceType || triage.selectedItem || triage.neighborhood) && (
        <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px]">
          {triage.serviceType && (
            <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1 font-medium text-ink ring-1 ring-border-warm">
              <PackageCheck className="h-3 w-3 text-brand" aria-hidden="true" />
              {SERVICE_LABELS[triage.serviceType]}
            </span>
          )}
          {triage.selectedItem && (
            <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1 font-medium text-ink ring-1 ring-border-warm tabular-nums">
              {triage.selectedItem.name} ({formatCurrency(triage.selectedItem.price)})
            </span>
          )}
          {triage.neighborhood && (
            <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1 font-medium text-ink ring-1 ring-border-warm tabular-nums">
              <MapPin className="h-3 w-3 text-wa-header" aria-hidden="true" />
              {triage.neighborhood.name} · Frete {formatCurrency(triage.neighborhood.fee)}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
