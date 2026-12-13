import { Booking, ScheduleDay, TimeSlotConfig } from '../types/demo';

export const TIME_SLOTS: TimeSlotConfig[] = [
  { time: '18:30', capacity: 4, isPeak: false },
  { time: '19:00', capacity: 4, isPeak: false },
  { time: '19:30', capacity: 4, isPeak: true },
  { time: '20:00', capacity: 4, isPeak: true },
  { time: '20:30', capacity: 4, isPeak: true },
  { time: '21:00', capacity: 4, isPeak: false },
  { time: '21:30', capacity: 4, isPeak: false },
  { time: '22:00', capacity: 4, isPeak: false },
  { time: '22:30', capacity: 3, isPeak: false },
];

const WEEKDAYS_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const WEEKDAYS_FULL = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
];
const MONTHS_SHORT = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
];

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getUpcomingDays(count = 7): ScheduleDay[] {
  const today = new Date();
  const days: ScheduleDay[] = [];

  for (let i = 0; i < count; i++) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    const weekday = date.getDay();
    const isClosed = weekday === 2; // Terça-feira: Fechado
    const dayNumber = String(date.getDate()).padStart(2, '0');
    const monthShort = MONTHS_SHORT[date.getMonth()];
    const shortWeekday = WEEKDAYS_SHORT[weekday];
    const fullWeekday = WEEKDAYS_FULL[weekday];
    const isToday = i === 0;

    days.push({
      dateKey: toDateKey(date),
      shortWeekday,
      dayNumber,
      monthShort,
      label: isToday ? `Hoje (${dayNumber}/${monthShort})` : `${shortWeekday} ${dayNumber}/${monthShort}`,
      fullLabel: isToday
        ? `Hoje, ${fullWeekday} (${dayNumber}/${monthShort})`
        : `${fullWeekday} (${dayNumber}/${monthShort})`,
      isToday,
      isClosed,
      hoursLabel: isClosed ? 'Fechado (Terça)' : '18:30 – 23:00',
    });
  }

  return days;
}

export function getDefaultOpenDateKey(): string {
  const days = getUpcomingDays(7);
  const open = days.find((d) => !d.isClosed);
  return (open ?? days[0]).dateKey;
}

export function getSlotOccupancy(
  bookings: Booking[],
  dateKey: string,
  timeSlot: string
): number {
  return bookings.filter(
    (b) => b.dateKey === dateKey && b.timeSlot === timeSlot && b.status !== 'cancelado'
  ).length;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatCurrencyNoCents(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export function getCurrentTimeHHMM(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}
