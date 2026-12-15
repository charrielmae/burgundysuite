<template>
  <button
    type="button"
    :disabled="!ctx?.canScrollPrev?.value"
    @click="ctx?.scrollPrev?.()"
    :class="[
      'absolute top-1/2 -left-11 sm:-left-13 -translate-y-1/2 h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-white text-[#2B0E14] border border-[#5A1C2A]/20 shadow-md hover:bg-gray-200 hover:text-gray-900 hover:border-gray-300 disabled:opacity-40 disabled:pointer-events-none transition-all duration-300 cursor-pointer flex items-center justify-center',
      $attrs.class,
    ]"
  >
    <ArrowLeft class="h-4 w-4 sm:h-5 sm:w-5" />
    <span class="sr-only">Previous slide</span>
  </button>
</template>

<script setup lang="ts">
import { inject } from 'vue';
import { ArrowLeft } from 'lucide-vue-next';

defineOptions({
  inheritAttrs: false,
});

const ctx = inject<any>('carouselContext', null);
</script>
