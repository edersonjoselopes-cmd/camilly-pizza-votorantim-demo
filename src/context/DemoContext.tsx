import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  createInitialBookings,
  INITIAL_CONVERSATIONS,
  INITIAL_INACTIVE_CUSTOMERS,
  INITIAL_NPS_ALERTS,
} from '../data/camillyData';
import {
  ActiveConversation,
  Booking,
  BookingStatus,
  ChatMessage,
  InactiveCustomer,
  NpsAlert,
  TriageState,
  ViewMode,
} from '../types/demo';
import {
  createWelcomeMessages,
  processBotAction,
  ScenarioId,
} from '../utils/botEngine';
import {
  getCurrentTimeHHMM,
  getDefaultOpenDateKey,
} from '../utils/scheduleUtils';

interface DemoMetrics {
  avgResponseSeconds: number;
  bookingsTodayCount: number;
  confirmationRate: number;
  todayRevenue: number;
  pendingNpsCount: number;
}

interface DemoContextValue {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  jumpToImpact: () => void;
  bookings: Booking[];
  selectedDateKey: string;
  setSelectedDateKey: (dateKey: string) => void;
  addBooking: (booking: Booking) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  messages: ChatMessage[];
  triage: TriageState;
  isBotTyping: boolean;
  sendUserMessage: (displayText: string, actionValue?: string) => void;
  triggerScenario: (scenario: ScenarioId, displayLabel: string) => void;
  selectSlotFromChat: (dateKey: string, dateLabel: string, timeSlot: string) => void;
  conversations: ActiveConversation[];
  toggleTakeover: (id: string) => void;
  npsAlerts: NpsAlert[];
  resolveNpsAlert: (id: string) => void;
  inactiveCustomers: InactiveCustomer[];
  reactivationDispatched: boolean;
  triggerReactivationBatch: () => void;
  metrics: DemoMetrics;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [viewMode, setViewMode] = useState<ViewMode>('client');
  const [bookings, setBookings] = useState<Booking[]>(() => createInitialBookings());
  const [selectedDateKey, setSelectedDateKey] = useState<string>(() =>
    getDefaultOpenDateKey()
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    createWelcomeMessages()
  );
  const [triage, setTriage] = useState<TriageState>({ step: 'idle' });
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [conversations, setConversations] = useState<ActiveConversation[]>(
    INITIAL_CONVERSATIONS
  );
  const [npsAlerts, setNpsAlerts] = useState<NpsAlert[]>(INITIAL_NPS_ALERTS);
  const [inactiveCustomers, setInactiveCustomers] = useState<InactiveCustomer[]>(
    INITIAL_INACTIVE_CUSTOMERS
  );
  const [reactivationDispatched, setReactivationDispatched] = useState(false);

  const triageRef = useRef<TriageState>(triage);
  triageRef.current = triage;

  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  const addBooking = useCallback((booking: Booking) => {
    setBookings((prev) => [
      booking,
      ...prev.map((item) => ({ ...item, isNew: false })),
    ]);
    setSelectedDateKey(booking.dateKey);
  }, []);

  const updateBookingStatus = useCallback((id: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status, isNew: false } : b))
    );
  }, []);

  const sendUserMessage = useCallback(
    (displayText: string, actionValue?: string) => {
      const trimmed = displayText.trim();
      if (!trimmed) return;

      const userMessage: ChatMessage = {
        id: `usr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'user',
        text: trimmed,
        timestamp: getCurrentTimeHHMM(),
        status: 'read',
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsBotTyping(true);

      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }

      const payload = actionValue ?? trimmed;

      typingTimerRef.current = window.setTimeout(() => {
        const result = processBotAction(payload, triageRef.current);
        setMessages((prev) => [...prev, ...result.botMessages]);
        setTriage(result.nextTriage);
        setIsBotTyping(false);

        if (result.createdBooking) {
          addBooking(result.createdBooking);
        }

        if (result.createdNpsAlert) {
          setNpsAlerts((prev) => [result.createdNpsAlert!, ...prev]);
        }

        setConversations((prev) =>
          prev.map((conv) =>
            conv.isLiveDemo
              ? {
                  ...conv,
                  customerName:
                    result.nextTriage.customerName ?? conv.customerName,
                  stage: result.conversationStage,
                  lastMessage: trimmed,
                  responseSeconds: Math.floor(4 + Math.random() * 6),
                  status: result.createdBooking ? 'concluido' : 'ia_ativa',
                }
              : conv
          )
        );
      }, 550);
    },
    [addBooking]
  );

  const triggerScenario = useCallback(
    (scenario: ScenarioId, displayLabel: string) => {
      setViewMode('client');
      sendUserMessage(displayLabel, `scenario:${scenario}`);
    },
    [sendUserMessage]
  );

  const selectSlotFromChat = useCallback(
    (dateKey: string, dateLabel: string, timeSlot: string) => {
      setSelectedDateKey(dateKey);
      sendUserMessage(
        `Prefiro ${dateLabel} às ${timeSlot}`,
        `slot:|${dateKey}|${dateLabel}|${timeSlot}`
      );
    },
    [sendUserMessage]
  );

  const toggleTakeover = useCallback((id: string) => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === id
          ? {
              ...conv,
              status: conv.status === 'humano' ? 'ia_ativa' : 'humano',
              stage:
                conv.status === 'humano'
                  ? 'Retomado pelo Assistente IA'
                  : 'Atendimento assumido pela recepção',
            }
          : conv
      )
    );
  }, []);

  const resolveNpsAlert = useCallback((id: string) => {
    setNpsAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, resolved: true } : a))
    );
  }, []);

  const triggerReactivationBatch = useCallback(() => {
    setInactiveCustomers((prev) =>
      prev.map((c) =>
        c.status === 'elegivel' ? { ...c, status: 'enviado' } : c
      )
    );
    setReactivationDispatched(true);
  }, []);

  const jumpToImpact = useCallback(() => {
    const target = document.getElementById('impacto-financeiro');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const resetDemo = useCallback(() => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
    }
    setBookings(createInitialBookings());
    setSelectedDateKey(getDefaultOpenDateKey());
    setMessages(createWelcomeMessages());
    setTriage({ step: 'idle' });
    setIsBotTyping(false);
    setConversations(INITIAL_CONVERSATIONS);
    setNpsAlerts(INITIAL_NPS_ALERTS);
    setInactiveCustomers(INITIAL_INACTIVE_CUSTOMERS);
    setReactivationDispatched(false);
  }, []);

  const metrics = useMemo<DemoMetrics>(() => {
    const activeBookings = bookings.filter((b) => b.status !== 'cancelado');
    const todayDefaultKey = getDefaultOpenDateKey();
    const todayBookings = activeBookings.filter(
      (b) => b.dateKey === todayDefaultKey
    );
    const totalRevenue = activeBookings.reduce((sum, b) => sum + b.total, 0);
    const confirmedCount = bookings.filter(
      (b) => b.status !== 'cancelado'
    ).length;
    const confirmationRate =
      bookings.length > 0
        ? Math.round((confirmedCount / bookings.length) * 100)
        : 96;

    const avgSec = Math.round(
      conversations.reduce((sum, c) => sum + c.responseSeconds, 0) /
        Math.max(1, conversations.length)
    );

    return {
      avgResponseSeconds: Math.min(11, Math.max(6, avgSec)),
      bookingsTodayCount: todayBookings.length,
      confirmationRate: Math.max(94, confirmationRate),
      todayRevenue: totalRevenue,
      pendingNpsCount: npsAlerts.filter((a) => !a.resolved).length,
    };
  }, [bookings, conversations, npsAlerts]);

  const value: DemoContextValue = {
    viewMode,
    setViewMode,
    jumpToImpact,
    bookings,
    selectedDateKey,
    setSelectedDateKey,
    addBooking,
    updateBookingStatus,
    messages,
    triage,
    isBotTyping,
    sendUserMessage,
    triggerScenario,
    selectSlotFromChat,
    conversations,
    toggleTakeover,
    npsAlerts,
    resolveNpsAlert,
    inactiveCustomers,
    reactivationDispatched,
    triggerReactivationBatch,
    metrics,
    resetDemo,
  };

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error('useDemo deve ser usado dentro de DemoProvider');
  }
  return ctx;
}
