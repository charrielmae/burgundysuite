<template>
  <div
    class="min-w-[11rem] rounded-lg border border-[#5A1C2A] bg-[#1A080C]/95 backdrop-blur-md px-3 py-2 text-xs text-white shadow-2xl pointer-events-none"
  >
    <div v-if="label" class="mb-1.5 font-semibold text-white flex items-center justify-between gap-3">
      <span>{{ label }}</span>
      <span v-if="badge" class="text-[10px] font-medium text-[#E5C378]/85">{{ badge }}</span>
    </div>
    <div class="space-y-1">
      <div
        v-for="entry in items"
        :key="entry.key"
        class="flex items-center justify-between gap-4"
      >
        <div class="flex items-center gap-1.5 text-white/70">
          <span
            class="h-2.5 w-2.5 shrink-0 rounded-[2px]"
            :style="{ backgroundColor: `var(--color-${entry.key}, ${entry.color})` }"
          />
          <span>{{ entry.label }}</span>
        </div>
        <span class="font-mono font-semibold tabular-nums text-white">
          {{ entry.formattedValue }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label?: string;
  badge?: string;
  items: Array<{
    key: string;
    label: string;
    color: string;
    formattedValue: string;
  }>;
}>();
</script>
