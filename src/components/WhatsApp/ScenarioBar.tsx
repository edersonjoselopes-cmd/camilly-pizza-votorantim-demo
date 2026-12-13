import { CalendarClock, DollarSign, MoonStar, ShieldCheck, Sparkles } from 'lucide-react';
import { ScenarioId } from '../../utils/botEngine';

interface ScenarioBarProps {
  onSelectScenario: (scenario: ScenarioId, label: string) => void;
  disabled?: boolean;
}

const SCENARIOS: Array<{
  id: ScenarioId;
  shortLabel: string;
  userPrompt: string;
  icon: typeof CalendarClock;
}> = [
  {
    id: 'scenario_schedule',
    shortLabel: 'Quero agendar horário',
    userPrompt: 'Olá! Quero agendar um pedido de pizza para hoje.',
    icon: CalendarClock,
  },
  {
    id: 'scenario_pricing',
    shortLabel: 'Qual o valor?',
    userPrompt: 'Qual o valor das pizzas e do frete para Votorantim?',
    icon: DollarSign,
  },
  {
    id: 'scenario_after_hours',
    shortLabel: 'Fora do horário',
    userPrompt: 'Oi, vocês estão abertos agora? Queria pedir hoje.',
    icon: MoonStar,
  },
  {
    id: 'scenario_nps',
    shortLabel: 'Filtro NPS',
    userPrompt: 'Quero testar a pesquisa pós-entrega (NPS).',
    icon: ShieldCheck,
  },
  {
    id: 'scenario_reactivation',
    shortLabel: 'Reativação 20+ dias',
    userPrompt: 'Simular cliente inativo há 24 dias recebendo cupom.',
    icon: Sparkles,
  },
];

export function ScenarioBar({ onSelectScenario, disabled }: ScenarioBarProps) {
  return (
    <div className="border-b border-border-warm bg-surface-subtle/80 px-3 py-2.5">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
          Cenários prontos para demonstração
        </span>
        <span className="text-[11px] text-ink-soft">Clique para simular ao vivo</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {SCENARIOS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelectScenario(item.id, item.userPrompt)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-brand/40 hover:bg-brand-soft hover:text-brand disabled:opacity-50"
            >
              <Icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
