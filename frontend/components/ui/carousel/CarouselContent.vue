<template>
  <div
    ref="contentRef"
    :class="[
      'flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar',
      $attrs.class,
    ]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, inject, onMounted, onBeforeUnmount } from 'vue';

defineOptions({
  inheritAttrs: false,
});

const contentRef = ref<HTMLElement | null>(null);
const ctx = inject<any>('carouselContext', null);

onMounted(() => {
  ctx?.registerViewport(contentRef.value);
});

onBeforeUnmount(() => {
  ctx?.registerViewport(null);
});
</script>
