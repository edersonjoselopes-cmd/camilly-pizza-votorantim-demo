import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/camillyData';

export function DemoFooter() {
  return (
    <footer className="mt-10 border-t border-border-warm bg-surface py-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 text-xs text-ink-muted sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-sm font-bold text-ink">
            {BUSINESS_INFO.name}
          </p>
          <p className="mt-1 flex items-start gap-1.5">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
            <span>{BUSINESS_INFO.address}</span>
          </p>
        </div>

        <div>
          <p className="font-semibold text-ink">Horário de Funcionamento</p>
          <p className="mt-1 flex items-start gap-1.5">
            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-wa-header" aria-hidden="true" />
            <span>{BUSINESS_INFO.hoursSummary}</span>
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end">
          <p className="flex items-center gap-1.5 font-semibold text-ink tabular-nums">
            <Phone className="h-3.5 w-3.5 text-wa-header" aria-hidden="true" />
            WhatsApp: {BUSINESS_INFO.phone} · Fixo: {BUSINESS_INFO.landline}
          </p>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 font-medium text-brand hover:underline"
          >
            <span>{BUSINESS_INFO.instagramHandle}</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
