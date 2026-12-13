import { MessageSquare } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { AuditOpportunitiesSection } from './AuditOpportunitiesSection';
import { BookingsQueue } from './BookingsQueue';
import { KpiStrip } from './KpiStrip';
import { LiveConversationsList } from './LiveConversationsList';

export function ManagementPanel() {
  const { setViewMode } = useDemo();

  return (
    <div className="space-y-6">
      {/* Intro Banner for Management Mode */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-warm bg-surface px-4 py-3.5 shadow-xs sm:px-5">
        <div>
          <span className="text-[11px] font-bold tracking-wide text-brand uppercase">
            Visão da Recepção & Gestão
          </span>
          <h1 className="font-display text-lg font-extrabold text-ink sm:text-xl">
            Operação em Tempo Real — Camilly Pizza Votorantim
          </h1>
          <p className="text-xs text-ink-muted">
            Tudo o que o cliente faz no WhatsApp cai automaticamente nesta fila de
            produção, atendimento e retenção.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setViewMode('client')}
          className="inline-flex items-center gap-2 rounded-xl bg-wa-header px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-wa-header/90"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para Simulador WhatsApp</span>
        </button>
      </div>

      {/* KPI Metrics */}
      <KpiStrip />

      {/* Main Split: Bookings Queue + Live Conversations */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <BookingsQueue />
        </div>
        <div className="xl:col-span-5">
          <LiveConversationsList />
        </div>
      </div>

      {/* Audit Score + 3 Opportunities + NPS + Reactivation */}
      <AuditOpportunitiesSection />
    </div>
  );
}
