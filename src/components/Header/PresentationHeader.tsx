import {
  LayoutDashboard,
  MessageSquare,
  RotateCcw,
  Star,
  TrendingUp,
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { BUSINESS_INFO } from '../../data/camillyData';
import { CamillyLogo } from '../Brand/CamillyLogo';

export function PresentationHeader() {
  const { viewMode, setViewMode, jumpToImpact, resetDemo, metrics } = useDemo();

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <CamillyLogo size="md" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-base font-bold tracking-tight text-ink sm:text-lg">
                {BUSINESS_INFO.name}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 text-xs font-semibold text-warning tabular-nums">
                <Star className="h-3 w-3 fill-amber-star text-amber-star" aria-hidden="true" />
                {BUSINESS_INFO.googleRating} ({BUSINESS_INFO.googleReviewsCount})
              </span>
            </div>
            <p className="truncate text-xs text-ink-muted">
              {BUSINESS_INFO.shortAddress} · Demonstração Interativa WhatsApp IA
            </p>
          </div>
        </div>

        {/* Presentation Mode Toggle + Quick Actions */}
        <div className="flex w-full flex-wrap items-center justify-between gap-2 lg:w-auto lg:justify-end">
          <div
            role="tablist"
            aria-label="Modo de apresentação comercial"
            className="inline-flex rounded-xl border border-border-warm bg-surface-subtle p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'client'}
              onClick={() => setViewMode('client')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                viewMode === 'client'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <MessageSquare className="h-4 w-4 text-wa-header" aria-hidden="true" />
              <span>Visão do Cliente Final</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'management'}
              onClick={() => setViewMode('management')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                viewMode === 'management'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <LayoutDashboard className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>Painel da Recepção / Gestão</span>
              {metrics.pendingNpsCount > 0 && (
                <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white tabular-nums">
                  {metrics.pendingNpsCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={jumpToImpact}
              className="inline-flex items-center gap-1.5 rounded-lg border border-success/30 bg-success-soft px-3 py-1.5 text-xs font-semibold text-success transition-colors hover:bg-success/15 tabular-nums"
            >
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Impacto: R$ 7.392/mês</span>
            </button>

            <button
              type="button"
              onClick={resetDemo}
              title="Reiniciar conversa e agenda para nova demonstração"
              aria-label="Reiniciar demonstração"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-warm bg-surface px-2.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reiniciar</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
