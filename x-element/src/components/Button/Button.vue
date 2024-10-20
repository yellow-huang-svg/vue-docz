<template>
  <button
    ref="_ref"
    class="x-button"
    :class="{
        [`x-button--${type}`]: type,
        [`x-button--${size}`]: size,
       'is-plain': plain,
       'is-round': round,
       'is-circle': circle,
       'is-disabled': disabled,
       'is-loading': loading
    }"
    :autoFocus="autoFocus"
    :type="nativeType"
    :disabled="disabled || loading"
  >
  <Icon icon="spinner" spin v-if="loading"></Icon>
  <Icon :icon="icon" v-if="icon"></Icon>
  <span>
    <slot />
  </span>
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ButtonProps } from "./types";
import Icon from '@/components/Icon/Icon.vue'
defineOptions({
    name: 'XButton'
})
withDefaults(defineProps<ButtonProps>(), {
    nativeType: 'button'
});

const _ref = ref<HTMLButtonElement>()

// 暴露组件实例
defineExpose({
    ref: _ref
})
</script>

<style scoped>
</style>
