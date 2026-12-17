import { ref, onMounted, onBeforeUnmount } from 'vue';

export type CheckoutUrgencyLevel = 'overdue' | 'due_today' | 'due_soon';

export interface CheckoutAlertInfo {
  booking: any;
  bookingId: number;
  level: CheckoutUrgencyLevel;
  priority: number;
  shortBadge: 'Overdue' | 'Due Today' | 'Due Soon';
  badgeLabel: string;
  countdownText: string;
  exactCountdown: string;
  deadlineIso: string;
  diffMs: number;
}

export function toLocalDateString(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseLocalNoonDeadline(dateStr?: string): Date | null {
  if (!dateStr || typeof dateStr !== 'string') return null;
  const clean = dateStr.trim().split('T')[0];
  const parts = clean.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => isNaN(n))) return null;
  const [year, month, day] = parts;
  // Standard resort check-out time is 12:00 PM (Noon) local time
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

export function formatShortDuration(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${Math.max(1, mins)}m`;
}

export function formatExactCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
}

export function evaluateBookingCheckoutAlert(booking: any, nowMs = Date.now()): CheckoutAlertInfo | null {
  if (!booking || booking.booking_status !== 'checked-in') return null;
  const rawDate = String(booking.check_out_date || '').trim().split('T')[0];
  const deadline = parseLocalNoonDeadline(rawDate);
  if (!deadline) return null;

  const now = new Date(nowMs);
  const todayStr = toLocalDateString(now);
  const tomorrowStr = toLocalDateString(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
  const diffMs = deadline.getTime() - nowMs;

  if (rawDate < todayStr || (rawDate === todayStr && diffMs <= 0)) {
    const isTodayPastNoon = rawDate === todayStr;
    return {
      booking,
      bookingId: Number(booking.booking_id),
      level: 'overdue',
      priority: 1,
      shortBadge: isTodayPastNoon ? 'Due Today' : 'Overdue',
      badgeLabel: isTodayPastNoon ? 'Due Today • Past 12:00 PM' : 'Overdue Check-Out',
      countdownText: isTodayPastNoon
        ? `Past 12:00 PM by ${formatShortDuration(Math.abs(diffMs))}`
        : `Overdue by ${formatShortDuration(Math.abs(diffMs))}`,
      exactCountdown: `12:00 PM check-out time reached (${formatShortDuration(Math.abs(diffMs))} ago)`,
      deadlineIso: deadline.toISOString(),
      diffMs,
    };
  }

  if (rawDate === todayStr && diffMs > 0) {
    return {
      booking,
      bookingId: Number(booking.booking_id),
      level: 'due_today',
      priority: 2,
      shortBadge: 'Due Today',
      badgeLabel: 'Due Today • 12:00 PM',
      countdownText: `Due in ${formatShortDuration(diffMs)}`,
      exactCountdown: `${formatExactCountdown(diffMs)} remaining until 12:00 PM`,
      deadlineIso: deadline.toISOString(),
      diffMs,
    };
  }

  if (rawDate === tomorrowStr || (diffMs > 0 && diffMs <= 36 * 3600 * 1000)) {
    return {
      booking,
      bookingId: Number(booking.booking_id),
      level: 'due_soon',
      priority: 3,
      shortBadge: 'Due Soon',
      badgeLabel: 'Due Soon • Tomorrow 12:00 PM',
      countdownText: `In ${formatShortDuration(diffMs)}`,
      exactCountdown: `${formatExactCountdown(diffMs)} remaining until check-out`,
      deadlineIso: deadline.toISOString(),
      diffMs,
    };
  }

  return null;
}

export function getApproachingCheckoutAlerts(bookings: any[], nowMs = Date.now()): CheckoutAlertInfo[] {
  if (!Array.isArray(bookings)) return [];
  const alerts: CheckoutAlertInfo[] = [];
  for (const b of bookings) {
    const info = evaluateBookingCheckoutAlert(b, nowMs);
    if (info) alerts.push(info);
  }
  return alerts.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    return a.diffMs - b.diffMs;
  });
}

export function useCheckoutClock(intervalMs = 1000) {
  const nowMs = ref(Date.now());
  let timer: ReturnType<typeof setInterval> | null = null;

  onMounted(() => {
    nowMs.value = Date.now();
    timer = setInterval(() => {
      nowMs.value = Date.now();
    }, intervalMs);
  });

  onBeforeUnmount(() => {
    if (timer) clearInterval(timer);
  });

  return { nowMs };
}
