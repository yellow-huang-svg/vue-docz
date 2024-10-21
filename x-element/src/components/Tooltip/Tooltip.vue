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
                <div id="arrow" data-popper-arrow></div>
            </div>
        </Transition>
    </div>
</template>
    
<script setup lang='ts'>
import { ref, watch, reactive, onUnmounted, computed } from 'vue'
import { Instance, createPopper } from '@popperjs/core';
import type { TooltipEmits, TooltipProps, TooltipInstance } from './types'
import useClickOutSide from '../../hooks/useClickOutSide';
import { debounce } from 'lodash-es'

defineOptions({
  name: 'XTooltip'
})
const props = withDefaults(defineProps<TooltipProps>(), {
    placement: 'bottom',
    trigger: 'hover',
    transition: 'fade',
    openDelay: 0,
    closeDelay: 0
})

const emits = defineEmits<TooltipEmits>()

const isOpen = ref(false)
const popperNode = ref<HTMLElement>()
const triggerNode = ref<HTMLElement>()
const popperContainerNode = ref<HTMLElement>()
let popperInstance: Instance | null = null
let events: Record<string, any> = reactive({})
let outerEvents: Record<string, any> = reactive({})
let openTimes = 0
let closeTimes = 0
const popperOptions = computed(() => {
    return {
        placement: props.placement,
        modifiers: [{
            name: 'offset',
            options: {
                offset: [0, 9]
            }
        }],
        ...props.popperOptions
    }
})

const togglePopper = () => {
    if (isOpen.value) {
        closeFinal()
    } else {
        openFinal()
    }
}

const open = () => {
    openTimes++
    console.log('openTimes', openTimes)
    isOpen.value = true
    emits('visible-change', true)                                   
}

const close = () => {
    closeTimes++
    console.log('closeTimes', closeTimes)
    isOpen.value = false
    emits('visible-change', false)
}
                                                                                        
const openDebounce = debounce(open, props.openDelay)
const closeDebounce = debounce(close, props.closeDelay)

const openFinal = () => {
    closeDebounce.cancel()
    openDebounce()
}

const closeFinal = () => {
    openDebounce.cancel()
    closeDebounce()
}

const attachEvents = () => {
    if (props.trigger === 'hover') {
        events['mouseenter'] = openFinal
        outerEvents['mouseleave'] = closeFinal
    } else if (props.trigger === 'click') {
        events['click'] = togglePopper
    }
}

useClickOutSide(popperContainerNode, () => {
    if (props.trigger === 'click' && isOpen.value && !props.manual) {
        closeFinal()
    }
    if (isOpen.value) {
        emits('click-outside', true)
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
    'show': openFinal,
    'hide': closeFinal
})
</script>
    
<style>
    
</style>