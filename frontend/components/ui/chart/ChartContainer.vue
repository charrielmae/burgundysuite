<template>
  <div
    :style="cssVars"
    :class="['min-h-[200px] w-full text-xs select-none', $attrs.class]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue';
import type { ChartConfig } from './types';

defineOptions({
  inheritAttrs: false,
});

const props = defineProps<{
  config: ChartConfig;
}>();

const cssVars = computed(() => {
  const vars: Record<string, string> = {};
  for (const [key, item] of Object.entries(props.config || {})) {
    if (item?.color) {
      vars[`--color-${key}`] = item.color;
    }
  }
  return vars;
});

provide(
  'chartConfig',
  computed(() => props.config)
);
</script>
