<template>
  <div class="flex flex-wrap items-center justify-center gap-5 pt-4 text-xs">
    <div
      v-for="(item, key) in resolvedConfig"
      :key="key"
      class="flex items-center gap-1.5 text-white/80 font-medium"
    >
      <span
        class="h-2.5 w-2.5 shrink-0 rounded-[2px]"
        :style="{ backgroundColor: `var(--color-${key}, ${item.color})` }"
      />
      <span>{{ item.label }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, computed, type ComputedRef } from 'vue';
import type { ChartConfig } from './types';

const props = defineProps<{
  config?: ChartConfig;
}>();

const injected = inject<ComputedRef<ChartConfig> | null>('chartConfig', null);
const resolvedConfig = computed(() => props.config || injected?.value || {});
</script>
