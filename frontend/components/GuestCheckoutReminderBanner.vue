<template>
  <Transition name="fade">
    <div
      v-if="primaryAlert && !isDismissed"
      :class="[
        'sticky top-20 z-30 w-full border-b px-4 sm:px-6 lg:px-8 py-3 shadow-lg backdrop-blur-md transition-colors',
        primaryAlert.level === 'overdue'
          ? 'bg-gradient-to-r from-rose-950 via-[#381018] to-rose-950 border-rose-500/50'
          : primaryAlert.level === 'due_today'
          ? 'bg-gradient-to-r from-[#381018] via-[#4A1521] to-[#381018] border-amber-400/50'
          : 'bg-gradient-to-r from-[#240A10] via-[#381018] to-[#240A10] border-[#E5C378]/40',
      ]"
    >
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        <!-- Left: Bell + Alert Message -->
        <div class="flex items-start sm:items-center gap-3 min-w-0">
          <div
            :class="[
              'w-9 h-9 rounded-full flex items-center justify-center shrink-0 border shadow-xs',
              primaryAlert.level === 'overdue'
                ? 'bg-rose-900/70 border-rose-400/60 text-rose-200'
                : 'bg-[#240A10] border-[#E5C378]/50 text-[#E5C378]',
            ]"
          >
            <BellRing class="w-4 h-4 animate-pulse" />
          </div>

          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span
                :class="[
                  'px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border',
                  primaryAlert.level === 'overdue'
                    ? 'bg-rose-950 text-rose-200 border-rose-400/50'
                    : primaryAlert.level === 'due_today'
                    ? 'bg-amber-950/90 text-amber-200 border-amber-400/50'
                    : 'bg-[#240A10] text-[#E5C378] border-[#E5C378]/40',
                ]"
              >
                {{ primaryAlert.badgeLabel }}
              </span>
              <span class="text-xs font-bold text-white truncate">
                {{ suiteName }} • Room #{{ roomNumber }}
              </span>
              <span class="text-[11px] font-mono text-[#E5C378]/85">
                (#BSR-2026-{{ primaryAlert.bookingId }})
              </span>
            </div>

            <p class="text-xs text-[#F5EFEB]/85 mt-1 flex flex-wrap items-center gap-1.5">
              <Clock class="w-3.5 h-3.5 text-[#E5C378] shrink-0" />
              <span>
                Scheduled Check-Out:
                <strong class="text-white">{{ primaryAlert.booking.check_out_date }} at 12:00 PM</strong>
              </span>
              <span class="text-white/40">•</span>
              <span class="font-mono font-semibold text-[#E5C378]">
                {{ primaryAlert.exactCountdown }}
              </span>
            </p>
          </div>
        </div>

        <!-- Right: Actions -->
        <div class="flex items-center gap-2.5 shrink-0 self-end md:self-center">
          <button
            type="button"
            @click="$emit('open-my-bookings')"
            class="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C378] text-[#2B0E14] text-[11px] font-bold uppercase tracking-wider hover:shadow-md transition-all cursor-pointer flex items-center gap-1.5"
          >
            <LogOut class="w-3.5 h-3.5" />
            <span>Check Out / Manage Stay</span>
          </button>

          <button
            type="button"
            @click="dismissAlert"
            aria-label="Dismiss check-out reminder"
            title="Dismiss reminder"
            class="w-7 h-7 rounded-full bg-[#240A10]/80 hover:bg-[#5A1C2A] border border-white/15 text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X class="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { BellRing, Clock, LogOut, X } from 'lucide-vue-next';
import { getApproachingCheckoutAlerts, useCheckoutClock } from '../composables/useCheckoutAlerts';

const props = defineProps<{
  activeBookings: any[];
}>();

defineEmits<{
  (e: 'open-my-bookings'): void;
}>();

const { nowMs } = useCheckoutClock(1000);
const dismissedBookingIds = ref<number[]>([]);

const alerts = computed(() => getApproachingCheckoutAlerts(props.activeBookings, nowMs.value));

const primaryAlert = computed(() => {
  return alerts.value.find((a) => !dismissedBookingIds.value.includes(a.bookingId)) || null;
});

const isDismissed = computed(() => !primaryAlert.value);

const suiteName = computed(() => {
  const b = primaryAlert.value?.booking;
  return b?.room_type?.room_type || b?.room_type || 'Luxury Suite';
});

const roomNumber = computed(() => {
  const b = primaryAlert.value?.booking;
  return b?.room?.room_number || b?.room_number || '—';
});

const dismissAlert = () => {
  if (primaryAlert.value) {
    dismissedBookingIds.value = [...dismissedBookingIds.value, primaryAlert.value.bookingId];
  }
};
</script>
