import { CheckCircle2, Clock, Sparkles, Star } from 'lucide-react';
import { DemoProvider, useDemo } from './context/DemoContext';
import { BUSINESS_INFO } from './data/camillyData';
import { ManagementPanel } from './components/Dashboard/ManagementPanel';
import { DemoFooter } from './components/Footer/DemoFooter';
import { PresentationHeader } from './components/Header/PresentationHeader';
import { FinancialImpactCard } from './components/Impact/FinancialImpactCard';
import { SmartSchedulePanel } from './components/Schedule/SmartSchedulePanel';
import { WhatsAppSimulator } from './components/WhatsApp/WhatsAppSimulator';

function DemoWorkspace() {
  const { viewMode } = useDemo();

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <PresentationHeader />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-6 sm:px-6">
        {viewMode === 'client' ? (
          <>
            {/* Compact Brand Hero Banner */}
            <section className="rounded-2xl border border-border-warm bg-surface p-4 shadow-xs sm:p-5">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-brand">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      Assistente WhatsApp 24/7 + Agendamento Automático
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-surface-subtle px-2.5 py-0.5 text-xs font-semibold text-ink-muted">
                      <Clock className="h-3.5 w-3.5 text-wa-header" aria-hidden="true" />
                      Resposta em &lt; 15s
                    </span>
                  </div>
                  <h1 className="mt-2 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                    Atendimento automático no WhatsApp para a{' '}
                    <span className="text-brand">{BUSINESS_INFO.name}</span>
                  </h1>
                  <p className="mt-1 text-sm text-ink-muted">
                    Teste ao vivo como a IA envia cardápio, calcula frete por bairro em
                    Votorantim, respeita o fechamento de terça-feira e grava o pedido
                    direto na agenda ao lado.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2 text-xs">
                  <div className="rounded-xl border border-border-warm bg-canvas px-3 py-2">
                    <span className="block text-[10px] font-semibold text-ink-soft uppercase">
                      Reputação Google
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-ink tabular-nums">
                      <Star className="h-3.5 w-3.5 fill-amber-star text-amber-star" aria-hidden="true" />
                      {BUSINESS_INFO.googleRating} ({BUSINESS_INFO.googleReviewsCount}{' '}
                      avaliações)
                    </span>
                  </div>
                  <div className="rounded-xl border border-border-warm bg-canvas px-3 py-2">
                    <span className="block text-[10px] font-semibold text-ink-soft uppercase">
                      Horário Oficial
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-ink">
                      <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                      Seg, Qua–Dom · 18:30–23:00
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Primary Split: WhatsApp Simulator + Live Smart Schedule */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <WhatsAppSimulator />
              </div>
              <div className="lg:col-span-6">
                <SmartSchedulePanel />
              </div>
            </div>
          </>
        ) : (
          <ManagementPanel />
        )}

        {/* Financial Impact Calculator (always accessible in 1 click for the sales call) */}
        <FinancialImpactCard />
      </main>

      <DemoFooter />
    </div>
  );
}

export function App() {
  return (
    <DemoProvider>
      <DemoWorkspace />
    </DemoProvider>
  );
}

export default App;
