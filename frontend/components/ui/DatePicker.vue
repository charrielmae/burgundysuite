<template>
  <div ref="rootEl" class="relative w-full">
    <button
      :id="id"
      type="button"
      @click="toggleOpen"
      :class="[
        'w-full flex items-center justify-between gap-2 text-left font-normal transition-colors cursor-pointer focus:outline-none',
        triggerClass,
      ]"
    >
      <span class="truncate" :class="modelValue ? 'text-white' : 'text-white/50'">
        {{ formattedLabel }}
      </span>
      <CalendarIcon class="w-3.5 h-3.5 text-[#E5C378] shrink-0 opacity-85" />
    </button>

    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="isOpen"
          ref="popoverEl"
          :style="popoverStyle"
          class="fixed z-[9999] w-72 rounded-2xl bg-[#2B0E14] border border-[#5A1C2A] text-white shadow-2xl p-3.5"
        >
          <!-- Month Header -->
          <div class="flex items-center justify-between pb-2.5 mb-2 border-b border-[#5A1C2A]/70">
            <button
              type="button"
              @click="prevMonth"
              aria-label="Previous month"
              class="w-7 h-7 rounded-lg bg-[#381018] hover:bg-[#5A1C2A] text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>

            <span class="font-serif text-sm font-bold text-[#E5C378] tracking-wide">
              {{ monthYearLabel }}
            </span>

            <button
              type="button"
              @click="nextMonth"
              aria-label="Next month"
              class="w-7 h-7 rounded-lg bg-[#381018] hover:bg-[#5A1C2A] text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>

          <!-- Weekday Headers -->
          <div class="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-wider text-white/45 mb-1">
            <span v-for="d in weekdays" :key="d" class="py-1">{{ d }}</span>
          </div>

          <!-- Days Grid -->
          <div class="grid grid-cols-7 gap-1">
            <button
              v-for="cell in calendarCells"
              :key="cell.iso"
              type="button"
              :disabled="cell.disabled"
              @click="selectDate(cell.iso)"
              :class="[
                'h-8 w-full rounded-lg text-xs font-medium flex items-center justify-center transition-all',
                cell.disabled
                  ? 'text-white/20 cursor-not-allowed'
                  : cell.iso === modelValue
                  ? 'bg-[#E5C378] text-[#2B0E14] font-bold shadow-md cursor-pointer'
                  : cell.isCurrentMonth
                  ? 'text-white hover:bg-[#5A1C2A] cursor-pointer'
                  : 'text-white/35 hover:bg-[#381018] cursor-pointer',
              ]"
            >
              {{ cell.day }}
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-vue-next';

const props = withDefaults(
  defineProps<{
    modelValue: string;
    id?: string;
    placeholder?: string;
    min?: string;
    triggerClass?: string;
  }>(),
  {
    modelValue: '',
    placeholder: 'Pick a date',
    min: '',
    triggerClass:
      'px-3 py-2 rounded-xl bg-[#381018] border border-[#5A1C2A] text-sm hover:border-[#E5C378]/60',
  }
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'change', value: string): void;
}>();

const isOpen = ref(false);
const rootEl = ref<HTMLElement | null>(null);
const popoverEl = ref<HTMLElement | null>(null);
const popoverStyle = ref<Record<string, string>>({});

const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const parseIso = (iso?: string): Date | null => {
  if (!iso || typeof iso !== 'string') return null;
  const clean = iso.trim().split('T')[0];
  const parts = clean.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => isNaN(n))) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
};

const toIso = (d: Date): string => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const initialDate = parseIso(props.modelValue) || new Date();
const viewYear = ref(initialDate.getFullYear());
const viewMonth = ref(initialDate.getMonth());

watch(
  () => props.modelValue,
  (val) => {
    const parsed = parseIso(val);
    if (parsed) {
      viewYear.value = parsed.getFullYear();
      viewMonth.value = parsed.getMonth();
    }
  }
);

const formattedLabel = computed(() => {
  const parsed = parseIso(props.modelValue);
  if (!parsed) return props.placeholder;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
});

const monthYearLabel = computed(() => {
  return new Date(viewYear.value, viewMonth.value, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
});

const calendarCells = computed(() => {
  const firstOfMonth = new Date(viewYear.value, viewMonth.value, 1);
  const startDay = firstOfMonth.getDay();
  const startDate = new Date(viewYear.value, viewMonth.value, 1 - startDay);

  const cells: Array<{ iso: string; day: number; isCurrentMonth: boolean; disabled: boolean }> = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
    const iso = toIso(d);
    const disabled = Boolean(props.min && iso < props.min);
    cells.push({
      iso,
      day: d.getDate(),
      isCurrentMonth: d.getMonth() === viewMonth.value,
      disabled,
    });
  }
  return cells;
});

const updatePosition = () => {
  if (!rootEl.value) return;
  const rect = rootEl.value.getBoundingClientRect();
  const width = 288;
  const left = Math.min(Math.max(12, rect.left), window.innerWidth - width - 12);
  const spaceBelow = window.innerHeight - rect.bottom;
  const top = spaceBelow >= 320 ? rect.bottom + 8 : Math.max(12, rect.top - 320);

  popoverStyle.value = {
    top: `${top}px`,
    left: `${left}px`,
  };
};

const toggleOpen = async () => {
  isOpen.value = !isOpen.value;
  if (isOpen.value) {
    await nextTick();
    updatePosition();
  }
};

const prevMonth = () => {
  if (viewMonth.value === 0) {
    viewMonth.value = 11;
    viewYear.value -= 1;
  } else {
    viewMonth.value -= 1;
  }
};

const nextMonth = () => {
  if (viewMonth.value === 11) {
    viewMonth.value = 0;
    viewYear.value += 1;
  } else {
    viewMonth.value += 1;
  }
};

const selectDate = (iso: string) => {
  emit('update:modelValue', iso);
  emit('change', iso);
  isOpen.value = false;
};

const handleOutsideClick = (evt: MouseEvent) => {
  if (!isOpen.value) return;
  const target = evt.target as Node | null;
  if (
    target &&
    !rootEl.value?.contains(target) &&
    !popoverEl.value?.contains(target)
  ) {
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
  window.addEventListener('scroll', updatePosition, true);
  window.addEventListener('resize', updatePosition);
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleOutsideClick);
  document.removeEventListener('keydown', handleKeydown);
  window.removeEventListener('scroll', updatePosition, true);
  window.removeEventListener('resize', updatePosition);
});
</script>
