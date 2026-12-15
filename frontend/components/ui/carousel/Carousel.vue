<template>
  <div
    role="region"
    aria-roledescription="carousel"
    tabindex="0"
    @keydown="handleKeyDown"
    :class="['relative focus:outline-none', $attrs.class]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, provide, onBeforeUnmount, nextTick } from 'vue';
import type { CarouselApi } from './types';

defineOptions({
  inheritAttrs: false,
});

const emit = defineEmits<{
  (e: 'init-api', api: CarouselApi): void;
}>();

const viewportEl = ref<HTMLElement | null>(null);
const selectedIndex = ref(0);
const slideCount = ref(0);
const selectListeners = new Set<() => void>();
let scrollRaf: number | null = null;
let mutationObserver: MutationObserver | null = null;

const notifySelect = () => {
  selectListeners.forEach((cb) => cb());
};

const updateSlideCount = () => {
  if (!viewportEl.value) return;
  const items = viewportEl.value.querySelectorAll('[aria-roledescription="slide"]');
  slideCount.value = items.length;
  if (selectedIndex.value >= slideCount.value && slideCount.value > 0) {
    selectedIndex.value = slideCount.value - 1;
  }
};

const canScrollPrev = computed(() => selectedIndex.value > 0);
const canScrollNext = computed(() => selectedIndex.value < slideCount.value - 1);

const scrollTo = (index: number) => {
  const el = viewportEl.value;
  if (!el || slideCount.value === 0) return;
  const clamped = Math.max(0, Math.min(slideCount.value - 1, index));
  el.scrollTo({
    left: clamped * el.clientWidth,
    behavior: 'smooth',
  });
  if (selectedIndex.value !== clamped) {
    selectedIndex.value = clamped;
    notifySelect();
  }
};

const scrollPrev = () => {
  if (canScrollPrev.value) {
    scrollTo(selectedIndex.value - 1);
  }
};

const scrollNext = () => {
  if (canScrollNext.value) {
    scrollTo(selectedIndex.value + 1);
  }
};

const handleScroll = () => {
  if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
  scrollRaf = requestAnimationFrame(() => {
    const el = viewportEl.value;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(Math.max(0, slideCount.value - 1), idx));
    if (clamped !== selectedIndex.value) {
      selectedIndex.value = clamped;
      notifySelect();
    }
  });
};

const api: CarouselApi = {
  scrollSnapList: () => Array.from({ length: slideCount.value }, (_, i) => i),
  selectedScrollSnap: () => selectedIndex.value,
  scrollPrev,
  scrollNext,
  scrollTo,
  canScrollPrev: () => canScrollPrev.value,
  canScrollNext: () => canScrollNext.value,
  on: (_event, cb) => {
    selectListeners.add(cb);
  },
  off: (_event, cb) => {
    selectListeners.delete(cb);
  },
};

const registerViewport = async (el: HTMLElement | null) => {
  if (viewportEl.value) {
    viewportEl.value.removeEventListener('scroll', handleScroll);
  }
  if (mutationObserver) {
    mutationObserver.disconnect();
    mutationObserver = null;
  }

  viewportEl.value = el;
  if (!el) return;

  el.addEventListener('scroll', handleScroll, { passive: true });
  mutationObserver = new MutationObserver(() => {
    updateSlideCount();
    notifySelect();
  });
  mutationObserver.observe(el, { childList: true, subtree: true });

  await nextTick();
  updateSlideCount();
  emit('init-api', api);
};

const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    scrollPrev();
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    scrollNext();
  }
};

onBeforeUnmount(() => {
  if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
  if (viewportEl.value) {
    viewportEl.value.removeEventListener('scroll', handleScroll);
  }
  if (mutationObserver) {
    mutationObserver.disconnect();
  }
  selectListeners.clear();
});

provide('carouselContext', {
  registerViewport,
  canScrollPrev,
  canScrollNext,
  scrollPrev,
  scrollNext,
});
</script>
