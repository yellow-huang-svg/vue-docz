<template>
    <div class="x-tooltip" v-on="outerEvents" ref="popperContainerNode">
        <div class="x-tooltip__trigger" ref="triggerNode" v-on="events">
            <slot />
        </div>
        <Transition name="fade">
            <div v-if="isOpen" class="x-tooltip__popper" ref="popperNode">
                <slot name="content">
                    {{ content }}
                </slot>
            </div>
        </Transition>
    </div>
</template>
    
<script setup lang='ts'>
import { ref, watch, reactive, onUnmounted, computed } from 'vue'
import { Instance, createPopper } from '@popperjs/core';
import type { TooltipEmits, TooltipProps, TooltipInstance } from './types'
import useClickOutSide from '../../hooks/useClickOutSide';
const props = withDefaults(defineProps<TooltipProps>(), {
    placement: 'bottom',
    trigger: 'hover',
    transition: 'fade'
})

const emits = defineEmits<TooltipEmits>()

const isOpen = ref(false)
const popperNode = ref<HTMLElement>()
const triggerNode = ref<HTMLElement>()
const popperContainerNode = ref<HTMLElement>()
let popperInstance: Instance | null = null
let events: Record<string, any> = reactive({})
let outerEvents: Record<string, any> = reactive({})
const popperOptions = computed(() => {
    return {
        placement: props.placement,
        ...props.popperOptions
    }
})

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

useClickOutSide(popperContainerNode, () => {
    if (props.trigger === 'click' && isOpen.value && !props.manual) {
        close()
    }
})
if (!props.manual) {
    attachEvents()
}

watch(() => props.manual, (isManual) => {
    if (isManual) {
        events = {}
        outerEvents = {}
    } else {
        attachEvents()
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
            popperInstance = createPopper(triggerNode.value, popperNode.value, popperOptions.value)
        } else {
            popperInstance?.destroy()
        }
    }
}, { flush: 'post' })

onUnmounted(() => {
    popperInstance?.destroy()
})

defineExpose<TooltipInstance>({
    'show': open,
    'hide': close
})
</script>
    
<style>
    
</style>