<template>
  <button
    :class="['tw-inline-flex tw-items-center tw-justify-center tw-rounded-2xl tw-px-4 tw-py-2 tw-font-medium',
             'tw-bg-brand/90 hover:tw-bg-brand tw-text-white tw-shadow',
             disabled && 'tw-opacity-60 tw-cursor-not-allowed']"
    v-bind="$attrs"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps<{ disabled?: boolean }>()
</script>
