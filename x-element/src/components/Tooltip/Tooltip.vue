<template>
    <div class="x-tooltip">
        <div class="x-tooltip__trigger" ref="triggerNode" @click="togglePopper">
            <slot />
        </div>
        <div v-if="isOpen" class="x-tooltip__popper" ref="popperNode">
            <slot name="content">
                {{ content }}
            </slot>
        </div>
    </div>
</template>
    
<script setup lang='ts'>
import { ref, watch } from 'vue'
import { Instance, createPopper } from '@popperjs/core';
import type { TooltipEmits, TooltipProps } from './types'
const props = withDefaults(defineProps<TooltipProps>(), {
    placement: 'bottom'
})

const emits = defineEmits<TooltipEmits>()

const isOpen = ref(false)
const popperNode = ref<HTMLElement>()
const triggerNode = ref<HTMLElement>()
let poperInstance: Instance | null = null

const togglePopper = () => {
    isOpen.value = !isOpen.value
    emits('visible-change', isOpen.value)
}

watch(isOpen, (newValue) => {
    if (newValue) {
        if (triggerNode.value && popperNode.value) {
            poperInstance = createPopper(triggerNode.value, popperNode.value, { placement: props.placement })
        } else {
            poperInstance?.destroy()
        }
    }
}, { flush: 'post' })
</script>
    
<style>
    
</style>