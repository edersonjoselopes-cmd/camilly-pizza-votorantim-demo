export type ViewMode = 'client' | 'management';

export type ServiceType =
  | 'delivery_pizza'
  | 'combo_familia'
  | 'encomenda_evento'
  | 'retirada_balcao';

export type BookingStatus =
  | 'confirmado'
  | 'em_preparo'
  | 'saiu_entrega'
  | 'concluido'
  | 'cancelado';

export type BookingOrigin =
  | 'WhatsApp IA'
  | 'Pré-agendado (Fora do Horário)'
  | 'Reativação IA';

export interface MenuItem {
  id: string;
  name: string;
  category: 'Tradicional' | 'Especial' | 'Combo' | 'Encomenda';
  serviceType: ServiceType;
  description: string;
  price: number;
  badge?: string;
}

export interface Neighborhood {
  id: string;
  name: string;
  fee: number;
  etaMinutes: string;
  isPickup?: boolean;
}

export interface Booking {
  id: string;
  protocol: string;
  customerName: string;
  customerPhone: string;
  serviceType: ServiceType;
  serviceLabel: string;
  itemsSummary: string;
  neighborhood: string;
  deliveryFee: number;
  subtotal: number;
  total: number;
  dateKey: string;
  dateLabel: string;
  timeSlot: string;
  paymentMethod: string;
  status: BookingStatus;
  origin: BookingOrigin;
  createdAt: string;
  isNew?: boolean;
  notes?: string;
}

export interface QuickAction {
  id: string;
  label: string;
  value: string;
  variant?: 'primary' | 'secondary' | 'warning';
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  status?: 'sent' | 'delivered' | 'read';
  quickActions?: QuickAction[];
  menuPreview?: MenuItem[];
  showSlotPicker?: boolean;
  bookingReceipt?: Booking;
  npsWidget?: boolean;
  tag?: string;
}

export type TriageStep =
  | 'idle'
  | 'service'
  | 'item'
  | 'neighborhood'
  | 'schedule'
  | 'customer'
  | 'payment'
  | 'done';

export interface TriageState {
  step: TriageStep;
  serviceType?: ServiceType;
  selectedItem?: MenuItem;
  neighborhood?: Neighborhood;
  dateKey?: string;
  dateLabel?: string;
  timeSlot?: string;
  customerName?: string;
  paymentMethod?: string;
  couponApplied?: string;
  discount?: number;
  origin?: BookingOrigin;
}

export interface ActiveConversation {
  id: string;
  customerName: string;
  phone: string;
  stage: string;
  lastMessage: string;
  responseSeconds: number;
  channelTag: string;
  status: 'ia_ativa' | 'humano' | 'concluido';
  isLiveDemo?: boolean;
}

export interface NpsAlert {
  id: string;
  customerName: string;
  phone: string;
  score: number;
  comment: string;
  actionTaken: string;
  createdAt: string;
  resolved: boolean;
}

export interface InactiveCustomer {
  id: string;
  name: string;
  phone: string;
  daysInactive: number;
  favoritePizza: string;
  lastOrderValue: number;
  status: 'elegivel' | 'enviado' | 'recuperado';
}

export interface ScheduleDay {
  dateKey: string;
  shortWeekday: string;
  dayNumber: string;
  monthShort: string;
  label: string;
  fullLabel: string;
  isToday: boolean;
  isClosed: boolean;
  hoursLabel: string;
}

export interface TimeSlotConfig {
  time: string;
  capacity: number;
  isPeak: boolean;
}
