<template>
  <div ref="rootEl" class="relative w-full">
    <button
      type="button"
      @click="toggleOpen"
      :class="[
        'w-full flex items-center justify-between gap-2 text-left transition-colors cursor-pointer focus:outline-none',
        triggerClass,
      ]"
    >
      <span class="truncate text-white">{{ selectedLabel }}</span>
      <ChevronDown
        :class="[
          'w-3.5 h-3.5 text-[#E5C378] shrink-0 transition-transform duration-200',
          isOpen ? 'rotate-180' : '',
        ]"
      />
    </button>

    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="isOpen"
          ref="menuEl"
          :style="menuStyle"
          class="fixed z-[9999] rounded-2xl bg-[#2B0E14] border border-[#5A1C2A] text-white shadow-2xl py-1.5 overflow-hidden"
        >
          <div
            v-if="label"
            class="px-3.5 py-2 text-[10px] font-bold uppercase tracking-widest text-[#E5C378] border-b border-[#5A1C2A]/60"
          >
            {{ label }}
          </div>

          <div class="max-h-64 overflow-y-auto py-1">
            <button
              v-for="opt in options"
              :key="String(opt.value)"
              type="button"
              :disabled="opt.disabled"
              @click="selectOption(opt.value)"
              :class="[
                'w-full px-3.5 py-2 text-xs text-left flex items-center gap-2.5 transition-colors',
                opt.disabled
                  ? 'opacity-40 cursor-not-allowed'
                  : 'hover:bg-[#381018] cursor-pointer',
              ]"
            >
              <span
                :class="[
                  'w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors',
                  isChecked(opt.value)
                    ? 'bg-[#E5C378] border-[#E5C378] text-[#2B0E14]'
                    : 'border-[#5A1C2A] bg-[#240A10]',
                ]"
              >
                <Check v-if="isChecked(opt.value)" class="w-3 h-3 stroke-[3]" />
              </span>
              <span class="truncate" :class="isChecked(opt.value) ? 'font-bold text-[#E5C378]' : 'text-white/90'">
                {{ opt.label }}
              </span>
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { ChevronDown, Check } from 'lucide-vue-next';

export interface DropdownOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

const props = withDefaults(
  defineProps<{
    modelValue: string | number;
    options: DropdownOption[];
    label?: string;
    placeholder?: string;
    triggerClass?: string;
  }>(),
  {
    placeholder: 'Select option',
    triggerClass:
      'px-3 py-2 rounded-xl bg-[#381018] border border-[#5A1C2A] text-sm hover:border-[#E5C378]/60',
  }
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
  (e: 'change', value: string | number): void;
}>();

const isOpen = ref(false);
const rootEl = ref<HTMLElement | null>(null);
const menuEl = ref<HTMLElement | null>(null);
const menuStyle = ref<Record<string, string>>({});

const selectedLabel = computed(() => {
  const found = props.options.find((o) => String(o.value) === String(props.modelValue));
  return found ? found.label : props.placeholder;
});

const isChecked = (val: string | number) => String(val) === String(props.modelValue);

const updatePosition = () => {
  if (!rootEl.value) return;
  const rect = rootEl.value.getBoundingClientRect();
  const minW = Math.max(200, rect.width);
  const left = Math.min(Math.max(12, rect.left), window.innerWidth - minW - 12);
  const spaceBelow = window.innerHeight - rect.bottom;
  const top = spaceBelow >= 220 ? rect.bottom + 6 : Math.max(12, rect.top - 220);

  menuStyle.value = {
    top: `${top}px`,
    left: `${left}px`,
    minWidth: `${minW}px`,
  };
};

const toggleOpen = async () => {
  isOpen.value = !isOpen.value;
  if (isOpen.value) {
    await nextTick();
    updatePosition();
  }
};

const selectOption = (val: string | number) => {
  emit('update:modelValue', val);
  emit('change', val);
  isOpen.value = false;
};

const handleOutsideClick = (evt: MouseEvent) => {
  if (!isOpen.value) return;
  const target = evt.target as Node | null;
  if (
    target &&
    !rootEl.value?.contains(target) &&
    !menuEl.value?.contains(target)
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
