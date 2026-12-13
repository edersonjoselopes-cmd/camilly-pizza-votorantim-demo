import { FormEvent, useEffect, useRef, useState } from 'react';
import { Bot, Phone, Send, ShieldCheck } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { BUSINESS_INFO } from '../../data/camillyData';
import { MenuItem } from '../../types/demo';
import { CamillyLogo } from '../Brand/CamillyLogo';
import { ChatBubble } from './ChatBubble';
import { ScenarioBar } from './ScenarioBar';

export function WhatsAppSimulator() {
  const {
    messages,
    bookings,
    isBotTyping,
    sendUserMessage,
    triggerScenario,
    selectSlotFromChat,
  } = useDemo();

  const [inputText, setInputText] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollAreaRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isBotTyping]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isBotTyping) return;
    sendUserMessage(inputText);
    setInputText('');
  };

  const handleQuickAction = (label: string, value: string) => {
    if (isBotTyping) return;
    sendUserMessage(label, value);
  };

  const handleSelectMenuItem = (item: MenuItem) => {
    if (isBotTyping) return;
    sendUserMessage(`Quero: ${item.name}`, `item:${item.id}`);
  };

  return (
    <section
      aria-label="Simulador WhatsApp IA"
      className="flex h-[670px] flex-col overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm"
    >
      {/* WhatsApp Top Bar */}
      <div className="flex items-center justify-between bg-wa-header px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <CamillyLogo size="md" className="rounded-full ring-2 ring-white/25" />
            <span
              className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full bg-[#25D366] ring-2 ring-wa-header"
              aria-hidden="true"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm font-bold text-white">{BUSINESS_INFO.name}</h2>
              <ShieldCheck
                className="h-3.5 w-3.5 text-[#25D366]"
                aria-label="Conta comercial verificada"
              />
            </div>
            <p className="text-[11px] text-white/85">
              {isBotTyping
                ? 'Assistente IA está digitando...'
                : 'Assistente IA 24/7 · resposta < 12s'}
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/95 sm:inline-flex">
          <Phone className="h-3 w-3" aria-hidden="true" />
          <span className="tabular-nums">{BUSINESS_INFO.phone}</span>
        </div>
      </div>

      {/* Ready Scenarios */}
      <ScenarioBar onSelectScenario={triggerScenario} disabled={isBotTyping} />

      {/* Chat Messages Area */}
      <div
        ref={scrollAreaRef}
        className="wa-chat-bg custom-scrollbar flex-1 space-y-3 overflow-y-auto px-3 py-4 sm:px-4"
        aria-live="polite"
      >
        <div className="flex justify-center">
          <span className="rounded-lg bg-surface/90 px-3 py-1 text-[11px] font-medium text-ink-muted shadow-xs">
            Hoje · Atendimento automático conectado à agenda de produção
          </span>
        </div>

        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={msg}
            bookings={bookings}
            onQuickAction={handleQuickAction}
            onSelectMenuItem={handleSelectMenuItem}
            onSelectSlot={selectSlotFromChat}
          />
        ))}

        {isBotTyping && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-xs border border-black/5 bg-surface px-3.5 py-2.5 text-xs text-ink-muted shadow-xs">
              <Bot className="h-3.5 w-3.5 text-wa-header" aria-hidden="true" />
              <span>Assistente IA digitando</span>
              <span className="inline-flex gap-0.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-soft [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-soft [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-soft [animation-delay:300ms]" />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Message Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-border-warm bg-surface-subtle px-3 py-2.5"
      >
        <label htmlFor="wa-message-input" className="sr-only">
          Digite uma mensagem como cliente da Camilly Pizza Votorantim
        </label>
        <input
          id="wa-message-input"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Digite como cliente (ex: Quero pedir calabresa para Vila Dominguinho)..."
          className="flex-1 rounded-xl border border-border-warm bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft focus:border-wa-header focus:outline-none"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isBotTyping}
          aria-label="Enviar mensagem"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wa-header text-white transition-colors hover:bg-wa-header/90 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}
