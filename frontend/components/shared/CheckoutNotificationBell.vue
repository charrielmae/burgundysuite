<template>
  <div ref="rootEl" class="relative">
    <button
      type="button"
      @click="isOpen = !isOpen"
      :title="
        alerts.length > 0
          ? `${alerts.length} guest check-out reminder(s) due or approaching`
          : 'Check-Out Reminders (No immediate check-outs due)'
      "
      aria-label="Check-out notifications"
      :class="[
        'relative p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center shadow-sm',
        variant === 'staff'
          ? 'bg-[#12080B] hover:bg-[#241319] border-zinc-500/40 text-zinc-200 hover:text-white'
          : 'bg-[#240A10] hover:bg-[#381018] border-[#E5C378]/40 text-[#E5C378] hover:text-white',
      ]"
    >
      <Bell :class="['w-4 h-4', hasUrgent ? 'animate-pulse text-rose-300' : '']" />

      <span
        v-if="alerts.length > 0"
        :class="[
          'absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-extrabold flex items-center justify-center shadow-md border',
          hasUrgent
            ? 'bg-rose-600 text-white border-rose-300/70'
            : 'bg-[#E5C378] text-[#2B0E14] border-[#2B0E14]',
        ]"
      >
        {{ alerts.length }}
      </span>
    </button>

    <!-- Notification Dropdown Panel -->
    <Transition name="fade">
      <div
        v-if="isOpen"
        :class="[
          'absolute right-0 mt-2.5 w-80 sm:w-96 rounded-2xl border shadow-2xl overflow-hidden z-50',
          variant === 'staff'
            ? 'bg-[#1B1014] border-zinc-500/40 text-white'
            : 'bg-[#2B0E14] border-[#5A1C2A] text-white',
        ]"
      >
        <!-- Dropdown Header -->
        <div
          :class="[
            'px-4 py-3.5 border-b flex items-center justify-between',
            variant === 'staff' ? 'bg-[#12080B] border-zinc-500/30' : 'bg-[#381018] border-[#5A1C2A]',
          ]"
        >
          <div class="flex items-center gap-2">
            <Bell class="w-4 h-4 text-[#E5C378]" />
            <div>
              <h4 class="font-serif text-sm font-bold text-white leading-tight">
                Check-Out Reminders
              </h4>
              <p class="text-[10px] text-white/55">
                Standard 12:00 PM Noon Departure Schedule
              </p>
            </div>
          </div>

          <span
            :class="[
              'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border',
              alerts.length > 0
                ? 'bg-rose-950/90 text-rose-200 border-rose-500/40'
                : 'bg-emerald-950/80 text-emerald-300 border-emerald-600/40',
            ]"
          >
            {{ alerts.length > 0 ? `${alerts.length} Active` : 'All Clear' }}
          </span>
        </div>

        <!-- Empty State -->
        <div v-if="alerts.length === 0" class="p-6 text-center space-y-2">
          <CheckCircle2 class="w-7 h-7 text-emerald-400 mx-auto" />
          <p class="text-xs font-semibold text-white">No Approaching Check-Outs</p>
          <p class="text-[11px] text-white/55">
            All active checked-in guests have departure dates beyond the next 24 hours.
          </p>
        </div>

        <!-- Alerts List -->
        <div v-else class="max-h-80 overflow-y-auto divide-y divide-white/10">
          <div
            v-for="item in alerts"
            :key="item.bookingId"
            class="p-3.5 hover:bg-white/5 transition-colors space-y-2"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="font-mono text-[11px] font-bold text-[#E5C378]">
                    #BSR-{{ item.bookingId }}
                  </span>
                  <span class="text-xs font-bold text-white truncate">
                    {{ item.booking.guest?.first_name }} {{ item.booking.guest?.last_name }}
                  </span>
                </div>
                <p class="text-[11px] text-white/70 truncate mt-0.5">
                  Room #{{ item.booking.room?.room_number }} • {{ item.booking.room_type?.room_type || 'Luxury Suite' }}
                </p>
              </div>

              <span
                :class="[
                  'px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shrink-0 border',
                  item.level === 'overdue'
                    ? 'bg-rose-950 text-rose-200 border-rose-500/50'
                    : item.level === 'due_today'
                    ? 'bg-amber-950 text-amber-200 border-amber-400/50'
                    : 'bg-[#240A10] text-[#E5C378] border-[#E5C378]/40',
                ]"
              >
                {{ item.shortBadge }}
              </span>
            </div>

            <div class="flex items-center justify-between gap-2 pt-1">
              <div class="flex items-center gap-1.5 text-[11px] text-white/75">
                <Clock class="w-3 h-3 text-[#E5C378] shrink-0" />
                <span>{{ item.booking.check_out_date }} (12:00 PM)</span>
                <span class="text-white/40">•</span>
                <span
                  :class="[
                    'font-semibold',
                    item.level === 'overdue' ? 'text-rose-300' : 'text-[#E5C378]',
                  ]"
                >
                  {{ item.countdownText }}
                </span>
              </div>

              <div class="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  @click="handleSelect(item.bookingId, false)"
                  class="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-semibold text-white transition-colors cursor-pointer"
                >
                  View
                </button>
                <button
                  type="button"
                  @click="handleSelect(item.bookingId, true)"
                  class="px-2.5 py-1 rounded-lg bg-rose-800/80 hover:bg-rose-700 text-[10px] font-bold text-white border border-rose-500/40 transition-colors cursor-pointer"
                >
                  Check Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { Bell, Clock, CheckCircle2 } from 'lucide-vue-next';
import { getApproachingCheckoutAlerts, useCheckoutClock } from '../../composables/useCheckoutAlerts';

const props = withDefaults(
  defineProps<{
    bookings: any[];
    variant?: 'admin' | 'staff';
  }>(),
  {
    bookings: () => [],
    variant: 'admin',
  }
);

const emit = defineEmits<{
  (e: 'select-booking', payload: { bookingId: number; openConfirm: boolean }): void;
}>();

const isOpen = ref(false);
const rootEl = ref<HTMLElement | null>(null);
const { nowMs } = useCheckoutClock(15000);

const alerts = computed(() => getApproachingCheckoutAlerts(props.bookings, nowMs.value));

const hasUrgent = computed(() =>
  alerts.value.some((a) => a.level === 'overdue' || a.level === 'due_today')
);

const handleSelect = (bookingId: number, openConfirm: boolean) => {
  isOpen.value = false;
  emit('select-booking', { bookingId, openConfirm });
};

const handleOutsideClick = (evt: MouseEvent) => {
  if (!isOpen.value) return;
  const target = evt.target as Node | null;
  if (rootEl.value && target && !rootEl.value.contains(target)) {
    isOpen.value = false;
  }
};

const handleKeydown = (evt: KeyboardEvent) => {
  if (evt.key === 'Escape' && isOpen.value) {
    isOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('mousedown', handleOutsideClick);
  document.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleOutsideClick);
  document.removeEventListener('keydown', handleKeydown);
});
</script>
