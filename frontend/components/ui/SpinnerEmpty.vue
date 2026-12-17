<template>
  <div
    class="w-full py-10 px-6 rounded-2xl bg-[#381018]/70 border border-[#5A1C2A] flex flex-col items-center justify-center text-center space-y-5"
  >
    <div class="flex flex-col items-center space-y-3">
      <div
        class="w-12 h-12 rounded-2xl bg-[#240A10] border border-[#E5C378]/40 flex items-center justify-center text-[#E5C378] shadow-md"
      >
        <Loader2 class="w-6 h-6 animate-spin" />
      </div>

      <div class="space-y-1.5 max-w-sm">
        <h4 class="font-serif text-lg font-bold text-white tracking-wide">
          {{ title }}
        </h4>
        <p class="text-xs text-white/70 leading-relaxed">
          {{ description }}
        </p>
      </div>
    </div>

    <button
      type="button"
      @click="$emit('cancel')"
      class="px-5 py-2 rounded-xl bg-[#240A10] hover:bg-[#5A1C2A] border border-[#5A1C2A] text-white/80 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
    >
      Cancel
    </button>
  </div>
</template>

<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next';

withDefaults(
  defineProps<{
    title?: string;
    description?: string;
  }>(),
  {
    title: 'Processing your request',
    description: 'Please wait while we process your request. Do not refresh the page.',
  }
);

defineEmits<{
  (e: 'cancel'): void;
}>();
</script>
