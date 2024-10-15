<template>
  <button
    class="x-button"
    :class="{
        [`x-button--${type}`]: type,
        [`x-button--${size}`]: size,
       'is-plain': plain,
       'is-round': round,
       'is-circle': circle,
       'is-disabled': disabled,
    }"
    :disabled="disabled"
  >
  <span>
    <slot />
  </span>
  </button>
</template>

<script setup lang="ts">
import type { ButtonProps } from "./types";
defineOptions({
    name: 'XButton'
})
defineProps<ButtonProps>();
</script>

<style scoped></style>
