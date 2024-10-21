<template>
    <div class="x-tooltip" v-on="outerEvents" ref="popperContainerNode">
        <div class="x-tooltip__trigger" ref="triggerNode" v-on="events">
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
import { ref, watch, reactive } from 'vue'
import { Instance, createPopper } from '@popperjs/core';
import type { TooltipEmits, TooltipProps } from './types'
import useClickOutSide from '../../hooks/useClickOutSide';
const props = withDefaults(defineProps<TooltipProps>(), {
    placement: 'bottom',
    trigger: 'hover'
})

const emits = defineEmits<TooltipEmits>()

const isOpen = ref(false)
const popperNode = ref<HTMLElement>()
const triggerNode = ref<HTMLElement>()
const popperContainerNode = ref<HTMLElement>()
let poperInstance: Instance | null = null
let events: Record<string, any> = reactive({})
let outerEvents: Record<string, any> = reactive({})

const togglePopper = () => {
    isOpen.value = !isOpen.value
    emits('visible-change', isOpen.value)
}

const open = () => {
    isOpen.value = true
    emits('visible-change', true)
}

const close = () => {
    isOpen.value = false
    emits('visible-change', false)
}

const attachEvents = () => {
    if (props.trigger === 'hover') {
        events['mouseenter'] = open
        outerEvents['mouseleave'] = close
    } else if (props.trigger === 'click') {
        events['click'] = togglePopper
    }
}

attachEvents()

useClickOutSide(popperContainerNode, () => {
    if (props.trigger === 'click' && isOpen.value) {
        close()
    }
})

watch(() => props.trigger, (newTrigger, oldTrigger) => {
    if (newTrigger !== oldTrigger) {
        // clear the events
        events = {}
        outerEvents = {}
        attachEvents()
    }
})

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