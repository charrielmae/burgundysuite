<template>
  <div
    role="group"
    aria-roledescription="slide"
    :class="['min-w-0 shrink-0 grow-0 basis-full snap-center', $attrs.class]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
defineOptions({
  inheritAttrs: false,
});
</script>
