import { Bot, UserCheck } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export function LiveConversationsList() {
  const { conversations, toggleTakeover, setViewMode } = useDemo();

  return (
    <section
      aria-label="Atendimentos em andamento"
      className="rounded-2xl border border-border-warm bg-surface p-4 shadow-xs sm:p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-bold text-ink">
            Atendimentos em Andamento (Tempo Real)
          </h3>
          <p className="text-xs text-ink-muted">
            A recepção acompanha a IA e pode assumir qualquer conversa com 1 clique
          </p>
        </div>
        <button
          type="button"
          onClick={() => setViewMode('client')}
          className="rounded-lg border border-wa-header/30 bg-wa-header/10 px-2.5 py-1 text-xs font-semibold text-wa-header hover:bg-wa-header/15"
        >
          Ver chat ao vivo
        </button>
      </div>

      <ul className="mt-4 space-y-2.5">
        {conversations.map((conv) => {
          const isHuman = conv.status === 'humano';
          const isDone = conv.status === 'concluido';
          return (
            <li
              key={conv.id}
              className={`rounded-xl border p-3 ${
                conv.isLiveDemo
                  ? 'border-wa-header/35 bg-wa-bubble-out/25'
                  : 'border-border-warm bg-canvas/70'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold text-ink">
                      {conv.customerName}
                    </span>
                    <span className="rounded bg-surface px-1.5 py-0.5 text-[10px] font-medium text-ink-muted ring-1 ring-border-warm">
                      {conv.channelTag}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-wa-header tabular-nums">
                      {conv.responseSeconds}s resp.
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-brand">{conv.stage}</p>
                  <p className="mt-0.5 truncate text-xs text-ink-muted">
                    {conv.lastMessage}
                  </p>
                </div>

                {!isDone && (
                  <button
                    type="button"
                    onClick={() => toggleTakeover(conv.id)}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                      isHuman
                        ? 'border-wa-header bg-wa-header text-white hover:bg-wa-header/90'
                        : 'border-border-warm bg-surface text-ink hover:border-brand hover:text-brand'
                    }`}
                  >
                    {isHuman ? (
                      <>
                        <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Devolver para IA</span>
                      </>
                    ) : (
                      <>
                        <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Assumir recepção</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
