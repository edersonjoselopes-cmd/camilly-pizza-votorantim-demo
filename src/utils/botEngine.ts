import {
  BUSINESS_INFO,
  MENU_ITEMS,
  NEIGHBORHOODS,
  SERVICE_LABELS,
} from '../data/camillyData';
import {
  Booking,
  ChatMessage,
  MenuItem,
  Neighborhood,
  NpsAlert,
  ServiceType,
  TriageState,
} from '../types/demo';
import {
  formatCurrency,
  getCurrentTimeHHMM,
  getUpcomingDays,
} from './scheduleUtils';

export type ScenarioId =
  | 'scenario_schedule'
  | 'scenario_pricing'
  | 'scenario_after_hours'
  | 'scenario_nps'
  | 'scenario_reactivation';

export interface BotTurnResult {
  botMessages: ChatMessage[];
  nextTriage: TriageState;
  createdBooking?: Booking;
  createdNpsAlert?: NpsAlert;
  conversationStage: string;
}

let msgSeq = 100;
function nextMsgId(prefix: string): string {
  msgSeq += 1;
  return `${prefix}-${Date.now()}-${msgSeq}`;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function createWelcomeMessages(): ChatMessage[] {
  return [
    {
      id: 'welcome-1',
      sender: 'bot',
      timestamp: getCurrentTimeHHMM(),
      tag: 'Assistente 24/7 · < 12s',
      text: `Olá! Bem-vindo à *${BUSINESS_INFO.name}* 🍕\n\nAtendemos em menos de 12 segundos — consulte sabores, calcule o frete na hora ou reserve seu horário de forno.\n\n*Horário:* ${BUSINESS_INFO.hoursSummary}\n*Avaliação Google:* ${BUSINESS_INFO.googleRating} ★ (${BUSINESS_INFO.googleReviewsCount} avaliações)\n\nComo posso ajudar você hoje?`,
      quickActions: [
        {
          id: 'qa-start-order',
          label: 'Quero agendar / pedir agora',
          value: 'scenario:scenario_schedule',
          variant: 'primary',
        },
        {
          id: 'qa-prices',
          label: 'Ver cardápio e valores',
          value: 'scenario:scenario_pricing',
        },
        {
          id: 'qa-after-hours',
          label: 'Testar fora do horário',
          value: 'scenario:scenario_after_hours',
        },
      ],
    },
  ];
}

function buildServiceTriageMessage(
  introText: string,
  origin?: TriageState['origin']
): ChatMessage {
  return {
    id: nextMsgId('bot'),
    sender: 'bot',
    timestamp: getCurrentTimeHHMM(),
    tag: origin === 'Pré-agendado (Fora do Horário)' ? 'Pré-agendamento 24/7' : 'Triagem Inteligente',
    text: introText,
    quickActions: [
      {
        id: 'srv-delivery',
        label: '🍕 Pizza Tradicional & Especial',
        value: 'service:delivery_pizza',
        variant: 'primary',
      },
      {
        id: 'srv-combo',
        label: '👨‍👩‍👧‍👦 Combo Família / Promoção',
        value: 'service:combo_familia',
      },
      {
        id: 'srv-evento',
        label: '🎉 Encomenda Agendada / Evento',
        value: 'service:encomenda_evento',
      },
      {
        id: 'srv-balcao',
        label: '🏪 Retirada no Balcão (Frete R$ 0)',
        value: 'service:retirada_balcao',
      },
    ],
  };
}

function buildMenuSelectionMessage(serviceType: ServiceType): ChatMessage {
  const filtered = MENU_ITEMS.filter((item) => item.serviceType === serviceType);
  const items = filtered.length > 0 ? filtered : MENU_ITEMS.slice(0, 4);

  return {
    id: nextMsgId('bot'),
    sender: 'bot',
    timestamp: getCurrentTimeHHMM(),
    tag: SERVICE_LABELS[serviceType],
    text: `Perfeito! Selecione abaixo a opção desejada para *${SERVICE_LABELS[serviceType]}*:`,
    menuPreview: items,
  };
}

function buildNeighborhoodMessage(selectedItem: MenuItem): ChatMessage {
  const deliveryNeighborhoods = NEIGHBORHOODS.filter((n) => !n.isPickup);

  return {
    id: nextMsgId('bot'),
    sender: 'bot',
    timestamp: getCurrentTimeHHMM(),
    tag: 'Cálculo Automático de Frete',
    text: `Ótima escolha: *${selectedItem.name}* (${formatCurrency(selectedItem.price)}).\n\nQual é o seu bairro em Votorantim para eu calcular o frete e o tempo estimado?`,
    quickActions: deliveryNeighborhoods.map((n) => ({
      id: `nb-${n.id}`,
      label: `${n.name} (${formatCurrency(n.fee)})`,
      value: `neighborhood:${n.id}`,
    })),
  };
}

function buildScheduleMessage(
  selectedItem: MenuItem,
  neighborhood: Neighborhood
): ChatMessage {
  const feeText = neighborhood.isPickup
    ? 'Frete Grátis (Retirada no balcão)'
    : `Frete ${neighborhood.name}: ${formatCurrency(neighborhood.fee)} (${neighborhood.etaMinutes})`;

  return {
    id: nextMsgId('bot'),
    sender: 'bot',
    timestamp: getCurrentTimeHHMM(),
    tag: 'Agenda Inteligente',
    text: `Anotado! *${selectedItem.name}* + *${feeText}*.\n\nEscolha abaixo a data e o horário disponível na nossa linha de forno (terças-feiras ficamos fechados):`,
    showSlotPicker: true,
  };
}

function buildCustomerPromptMessage(dateLabel: string, timeSlot: string): ChatMessage {
  return {
    id: nextMsgId('bot'),
    sender: 'bot',
    timestamp: getCurrentTimeHHMM(),
    tag: 'Dados do Pedido',
    text: `Horário *${dateLabel} às ${timeSlot}* reservado temporariamente! ⏳\n\nDigite seu *nome completo* para confirmar (ou use o preenchimento rápido abaixo):`,
    quickActions: [
      {
        id: 'cust-marina',
        label: 'Usar: Marina Oliveira',
        value: 'customer:Marina Oliveira',
        variant: 'primary',
      },
      {
        id: 'cust-carlos',
        label: 'Usar: Carlos Eduardo Silva',
        value: 'customer:Carlos Eduardo Silva',
      },
    ],
  };
}

function buildPaymentPromptMessage(customerName: string): ChatMessage {
  return {
    id: nextMsgId('bot'),
    sender: 'bot',
    timestamp: getCurrentTimeHHMM(),
    tag: 'Fechamento',
    text: `Obrigado, *${customerName}*! Como prefere realizar o pagamento?`,
    quickActions: [
      { id: 'pay-pix', label: 'Pix (Aprovação imediata)', value: 'payment:Pix', variant: 'primary' },
      { id: 'pay-card', label: 'Cartão na entrega', value: 'payment:Cartão na entrega' },
      { id: 'pay-cash', label: 'Dinheiro', value: 'payment:Dinheiro' },
    ],
  };
}

function createProtocol(): string {
  const num = Math.floor(2050 + Math.random() * 890);
  return `#CPV-${num}`;
}

export function processBotAction(
  rawInput: string,
  triage: TriageState
): BotTurnResult {
  const now = getCurrentTimeHHMM();

  // 1. Scenarios triggered by quick buttons or scenario bar
  if (rawInput.startsWith('scenario:')) {
    const scenario = rawInput.replace('scenario:', '') as ScenarioId;

    if (scenario === 'scenario_schedule') {
      return {
        botMessages: [
          buildServiceTriageMessage(
            'Excelente! Vamos montar seu pedido ou agendamento na *Camilly Pizza Votorantim* em segundos.\n\nQual tipo de atendimento você procura?',
            'WhatsApp IA'
          ),
        ],
        nextTriage: { step: 'service', origin: 'WhatsApp IA' },
        conversationStage: 'Triagem de serviço iniciada',
      };
    }

    if (scenario === 'scenario_pricing') {
      const topItems = MENU_ITEMS.slice(0, 5);
      const freights = NEIGHBORHOODS.filter((n) => !n.isPickup)
        .slice(0, 4)
        .map((n) => `• ${n.name}: ${formatCurrency(n.fee)}`)
        .join('\n');

      return {
        botMessages: [
          {
            id: nextMsgId('bot'),
            sender: 'bot',
            timestamp: now,
            tag: 'Cardápio & Frete Oficial',
            text: `Aqui estão os campeões de custo-benefício da *${BUSINESS_INFO.name}* (4.7 ★ no Google):\n\n*Taxa de entrega por bairro:*\n${freights}\n• Retirada na Vila Dominguinho: Grátis`,
            menuPreview: topItems,
            quickActions: [
              {
                id: 'qa-after-price-order',
                label: 'Fazer pedido / agendar horário',
                value: 'scenario:scenario_schedule',
                variant: 'primary',
              },
            ],
          },
        ],
        nextTriage: { step: 'idle' },
        conversationStage: 'Cardápio e frete enviados (4s)',
      };
    }

    if (scenario === 'scenario_after_hours') {
      const days = getUpcomingDays(7);
      const nextOpen = days.find((d) => !d.isClosed && !d.isToday) ?? days.find((d) => !d.isClosed) ?? days[0];

      return {
        botMessages: [
          {
            id: nextMsgId('bot'),
            sender: 'bot',
            timestamp: now,
            tag: 'Atendimento Fora do Horário (8s)',
            text: `Olá! Agora nossa cozinha está fechada (*${BUSINESS_INFO.hoursSummary}*), mas eu continuo online 24h! 🌙\n\nNão se preocupe: você já pode escolher sua pizza e garantir prioridade de forno para *${nextOpen.fullLabel}* a partir das 18:30.\n\nComo deseja seguir?`,
            quickActions: [
              {
                id: 'qa-pre-schedule-combo',
                label: 'Pré-agendar pedido para próxima abertura',
                value: 'service:delivery_pizza',
                variant: 'primary',
              },
              {
                id: 'qa-pre-schedule-evento',
                label: 'Reservar Kit Festa / Encomenda',
                value: 'service:encomenda_evento',
              },
            ],
          },
        ],
        nextTriage: {
          step: 'service',
          origin: 'Pré-agendado (Fora do Horário)',
        },
        conversationStage: 'Pré-agendamento fora do horário',
      };
    }

    if (scenario === 'scenario_nps') {
      return {
        botMessages: [
          {
            id: nextMsgId('bot'),
            sender: 'bot',
            timestamp: now,
            tag: 'Filtro NPS Pós-Entrega',
            text: `Oi! Aqui é o Assistente da *Camilly Pizza Votorantim* 🍕\n\nVi que seu pedido chegou há 25 minutos. De 0 a 10, como foi a qualidade do recheio, temperatura e velocidade da entrega hoje?\n\n*(Simule abaixo os dois caminhos para o dono ver como protegemos a nota 4.7 ★ no Google)*`,
            npsWidget: true,
            quickActions: [
              {
                id: 'nps-low',
                label: 'Simular Nota 6 (Recheio/temperatura no pico)',
                value: 'nps:low',
                variant: 'warning',
              },
              {
                id: 'nps-high',
                label: 'Simular Nota 10 (Perfeita e rápida!)',
                value: 'nps:high',
                variant: 'primary',
              },
            ],
          },
        ],
        nextTriage: { step: 'idle' },
        conversationStage: 'Pesquisa NPS pós-entrega enviada',
      };
    }

    if (scenario === 'scenario_reactivation') {
      return {
        botMessages: [
          {
            id: nextMsgId('bot'),
            sender: 'bot',
            timestamp: now,
            tag: 'Campanha Dias Fracos (>20 dias)',
            text: `Oi! Faz 24 dias desde o seu último pedido na *Camilly Pizza Votorantim* e sentimos sua falta por aqui 😍\n\nPreparamos um mimo exclusivo para esta semana: use o cupom *VOLTACAMILLY15* e ganhe *R$ 15,00 de desconto* em qualquer pizza grande ou combo!\n\nQuer aproveitar e já deixar agendado para hoje?`,
            quickActions: [
              {
                id: 'react-claim',
                label: 'Resgatar R$ 15 OFF e pedir agora',
                value: 'claim_coupon:VOLTACAMILLY15',
                variant: 'primary',
              },
              {
                id: 'react-menu',
                label: 'Ver cardápio com desconto',
                value: 'scenario:scenario_pricing',
              },
            ],
          },
        ],
        nextTriage: {
          step: 'idle',
          couponApplied: 'VOLTACAMILLY15',
          discount: 15,
          origin: 'Reativação IA',
        },
        conversationStage: 'Cupom de reativação enviado',
      };
    }
  }

  // 2. Claim reactivation coupon
  if (rawInput.startsWith('claim_coupon:')) {
    const coupon = rawInput.replace('claim_coupon:', '');
    return {
      botMessages: [
        buildServiceTriageMessage(
          `Cupom *${coupon}* (R$ 15,00 OFF) ativado no seu número! 🎉\n\nEscolha a categoria abaixo para aplicar o desconto automaticamente:`,
          'Reativação IA'
        ),
      ],
      nextTriage: {
        step: 'service',
        couponApplied: coupon,
        discount: 15,
        origin: 'Reativação IA',
      },
      conversationStage: 'Reativação convertendo em pedido',
    };
  }

  // 3. NPS Simulation outcomes
  if (rawInput === 'nps:low') {
    const alert: NpsAlert = {
      id: `nps-${Date.now()}`,
      customerName: 'Visitante da Demo (Simulação)',
      phone: '(15) 99716-0000',
      score: 6,
      comment: 'Recheio veio um pouco deslocado / morno durante o horário de pico.',
      actionTaken:
        'Contenção automática via WhatsApp: cupom #REPARO15 gerado e alerta enviado ao gerente antes de ir ao Google.',
      createdAt: `Hoje · ${now}`,
      resolved: false,
    };

    return {
      botMessages: [
        {
          id: nextMsgId('bot'),
          sender: 'bot',
          timestamp: now,
          tag: 'Contenção Interna (Proteção 4.7 ★)',
          text: `Poxa, sentimos muito por essa experiência no horário de pico! 🙏\n\nJá registrei seu relato direto com a gerência da cozinha para corrigirmos na hora e liberei um vale de *R$ 15,00* (*#REPARO15*) para seu próximo pedido.\n\n*Ação nos bastidores:* Este feedback ficou retido no Painel da Gestão e não virou nota 1 estrela pública no Google.`,
          quickActions: [
            {
              id: 'nps-new-order',
              label: 'Iniciar novo pedido / agendamento',
              value: 'scenario:scenario_schedule',
            },
          ],
        },
      ],
      nextTriage: { step: 'idle' },
      createdNpsAlert: alert,
      conversationStage: 'Contenção NPS registrada no painel',
    };
  }

  if (rawInput === 'nps:high') {
    const alert: NpsAlert = {
      id: `nps-${Date.now()}`,
      customerName: 'Visitante da Demo (Simulação)',
      phone: '(15) 99716-0000',
      score: 10,
      comment: 'Entrega rápida na Vila Dominguinho e pizza super recheada!',
      actionTaken: 'Convite automático enviado para avaliação 5★ no Perfil do Google.',
      createdAt: `Hoje · ${now}`,
      resolved: true,
    };

    return {
      botMessages: [
        {
          id: nextMsgId('bot'),
          sender: 'bot',
          timestamp: now,
          tag: 'Conversão em Avaliação Google',
          text: `Que alegria saber disso! 🍕🔥\n\nComo você deu nota 10, sua opinião ajuda muito uma pizzaria familiar de Votorantim. Pode deixar essas 5 estrelas no nosso perfil do Google? Leva só 10 segundos:\n\n🔗 *g.page/r/camilly-pizza-votorantim/review*\n\nObrigado pela preferência!`,
          quickActions: [
            {
              id: 'nps-again',
              label: 'Fazer outro pedido',
              value: 'scenario:scenario_schedule',
            },
          ],
        },
      ],
      nextTriage: { step: 'idle' },
      createdNpsAlert: alert,
      conversationStage: 'Cliente promotor direcionado ao Google',
    };
  }

  // 4. Service selection
  if (rawInput.startsWith('service:')) {
    const serviceType = rawInput.replace('service:', '') as ServiceType;
    return {
      botMessages: [buildMenuSelectionMessage(serviceType)],
      nextTriage: {
        ...triage,
        step: 'item',
        serviceType,
      },
      conversationStage: `Escolhendo item (${SERVICE_LABELS[serviceType]})`,
    };
  }

  // 5. Item selection
  if (rawInput.startsWith('item:')) {
    const itemId = rawInput.replace('item:', '');
    const selectedItem = MENU_ITEMS.find((i) => i.id === itemId);
    if (selectedItem) {
      if (triage.serviceType === 'retirada_balcao' || selectedItem.serviceType === 'retirada_balcao') {
        const pickup = NEIGHBORHOODS.find((n) => n.isPickup) ?? NEIGHBORHOODS[NEIGHBORHOODS.length - 1];
        return {
          botMessages: [buildScheduleMessage(selectedItem, pickup)],
          nextTriage: {
            ...triage,
            step: 'schedule',
            serviceType: triage.serviceType ?? selectedItem.serviceType,
            selectedItem,
            neighborhood: pickup,
          },
          conversationStage: 'Selecionando data e horário',
        };
      }

      return {
        botMessages: [buildNeighborhoodMessage(selectedItem)],
        nextTriage: {
          ...triage,
          step: 'neighborhood',
          serviceType: triage.serviceType ?? selectedItem.serviceType,
          selectedItem,
        },
        conversationStage: 'Calculando frete por bairro',
      };
    }
  }

  // 6. Neighborhood selection
  if (rawInput.startsWith('neighborhood:')) {
    const nbId = rawInput.replace('neighborhood:', '');
    const neighborhood = NEIGHBORHOODS.find((n) => n.id === nbId);
    if (neighborhood && triage.selectedItem) {
      return {
        botMessages: [buildScheduleMessage(triage.selectedItem, neighborhood)],
        nextTriage: {
          ...triage,
          step: 'schedule',
          neighborhood,
        },
        conversationStage: 'Selecionando data e horário',
      };
    }
  }

  // 7. Slot selection (from inline picker or right-hand schedule panel)
  if (rawInput.startsWith('slot:')) {
    const [, dateKey, dateLabel, timeSlot] = rawInput.split('|');
    if (dateKey && dateLabel && timeSlot) {
      return {
        botMessages: [buildCustomerPromptMessage(dateLabel, timeSlot)],
        nextTriage: {
          ...triage,
          step: 'customer',
          dateKey,
          dateLabel,
          timeSlot,
        },
        conversationStage: `Horário ${dateLabel} ${timeSlot} reservado`,
      };
    }
  }

  // 8. Customer name (via button or typed text when step === 'customer')
  if (rawInput.startsWith('customer:') || triage.step === 'customer') {
    const customerName = rawInput.startsWith('customer:')
      ? rawInput.replace('customer:', '').trim()
      : rawInput.trim();

    if (customerName.length >= 2) {
      return {
        botMessages: [buildPaymentPromptMessage(customerName)],
        nextTriage: {
          ...triage,
          step: 'payment',
          customerName,
        },
        conversationStage: 'Escolhendo pagamento',
      };
    }
  }

  // 9. Payment & booking confirmation
  if (rawInput.startsWith('payment:') || triage.step === 'payment') {
    const paymentMethod = rawInput.startsWith('payment:')
      ? rawInput.replace('payment:', '').trim()
      : rawInput.trim();

    const item = triage.selectedItem ?? MENU_ITEMS[0];
    const neighborhood = triage.neighborhood ?? NEIGHBORHOODS[0];
    const days = getUpcomingDays(7);
    const defaultDay = days.find((d) => !d.isClosed) ?? days[0];
    const dateKey = triage.dateKey ?? defaultDay.dateKey;
    const dateLabel = triage.dateLabel ?? defaultDay.label;
    const timeSlot = triage.timeSlot ?? '20:00';
    const customerName = triage.customerName ?? 'Cliente Demo';
    const discount = triage.discount ?? 0;
    const subtotal = Math.max(0, Number((item.price - discount).toFixed(2)));
    const total = Number((subtotal + neighborhood.fee).toFixed(2));
    const serviceType = triage.serviceType ?? item.serviceType;

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      protocol: createProtocol(),
      customerName,
      customerPhone: '(15) 99716-0000',
      serviceType,
      serviceLabel: SERVICE_LABELS[serviceType],
      itemsSummary: triage.couponApplied
        ? `${item.name} (Cupom ${triage.couponApplied})`
        : item.name,
      neighborhood: neighborhood.name,
      deliveryFee: neighborhood.fee,
      subtotal,
      total,
      dateKey,
      dateLabel,
      timeSlot,
      paymentMethod,
      status: 'confirmado',
      origin: triage.origin ?? 'WhatsApp IA',
      createdAt: now,
      isNew: true,
      notes: triage.couponApplied
        ? `Desconto de ${formatCurrency(discount)} aplicado via ${triage.couponApplied}.`
        : undefined,
    };

    return {
      botMessages: [
        {
          id: nextMsgId('bot'),
          sender: 'bot',
          timestamp: now,
          tag: 'Agendamento Confirmado ✅',
          text: `Prontinho, *${customerName}*! Seu pedido já entrou automaticamente na agenda de produção da *Camilly Pizza Votorantim*.\n\nVeja o comprovante e confira na agenda ao lado em tempo real:`,
          bookingReceipt: newBooking,
          quickActions: [
            {
              id: 'after-confirm-new',
              label: 'Simular outro pedido',
              value: 'scenario:scenario_schedule',
            },
            {
              id: 'after-confirm-nps',
              label: 'Testar Filtro NPS pós-entrega',
              value: 'scenario:scenario_nps',
            },
          ],
        },
      ],
      nextTriage: { step: 'done' },
      createdBooking: newBooking,
      conversationStage: `Confirmado ${newBooking.protocol}`,
    };
  }

  // 10. Natural language intent detection for free-typed PT-BR messages
  const norm = normalize(rawInput);

  if (
    norm.includes('agend') ||
    norm.includes('pedi') ||
    norm.includes('quero uma pizza') ||
    norm.includes('comprar') ||
    norm.includes('horario') && !norm.includes('fora') && !norm.includes('funciona')
  ) {
    return processBotAction('scenario:scenario_schedule', triage);
  }

  if (
    norm.includes('valor') ||
    norm.includes('preco') ||
    norm.includes('quanto') ||
    norm.includes('cardapio') ||
    norm.includes('sabor') ||
    norm.includes('frete') ||
    norm.includes('entrega')
  ) {
    return processBotAction('scenario:scenario_pricing', triage);
  }

  if (
    norm.includes('terca') ||
    norm.includes('fechado') ||
    norm.includes('fora do horario') ||
    norm.includes('funciona') ||
    norm.includes('aberto')
  ) {
    return processBotAction('scenario:scenario_after_hours', triage);
  }

  if (norm.includes('nps') || norm.includes('reclam') || norm.includes('avaliac') || norm.includes('nota')) {
    return processBotAction('scenario:scenario_nps', triage);
  }

  if (norm.includes('cupom') || norm.includes('desconto') || norm.includes('promo') || norm.includes('reativ')) {
    return processBotAction('scenario:scenario_reactivation', triage);
  }

  // Check if user typed a neighborhood name directly during neighborhood step
  if (triage.step === 'neighborhood') {
    const matchedNb = NEIGHBORHOODS.find((n) => norm.includes(normalize(n.name).split(' ')[0]));
    if (matchedNb) {
      return processBotAction(`neighborhood:${matchedNb.id}`, triage);
    }
  }

  // Helpful fallback keeping context
  return {
    botMessages: [
      {
        id: nextMsgId('bot'),
        sender: 'bot',
        timestamp: now,
        tag: 'Assistente Camilly IA',
        text: `Entendi! Para acelerar seu atendimento na *Camilly Pizza Votorantim*, escolha uma das opções abaixo ou me diga qual sabor deseja pedir:`,
        quickActions: [
          {
            id: 'fb-order',
            label: '🍕 Fazer pedido / agendar horário',
            value: 'scenario:scenario_schedule',
            variant: 'primary',
          },
          {
            id: 'fb-menu',
            label: '📋 Ver cardápio e frete',
            value: 'scenario:scenario_pricing',
          },
          {
            id: 'fb-hours',
            label: '🕒 Horário / Pré-agendamento',
            value: 'scenario:scenario_after_hours',
          },
        ],
      },
    ],
    nextTriage: triage,
    conversationStage: 'Orientando cliente no menu',
  };
}
