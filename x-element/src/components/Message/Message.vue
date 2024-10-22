<template>
    <div class="x-message"
    v-show="visible"
        :class="{
            [`x-message--${type}`]: type,
            'is-close': showClose
        }" role="alert">
        <div class="x-message__content">
            <slot>
                <RenderVNode :vNode="message" v-if="message"></RenderVNode>
            </slot>
        </div>
        <div class="x-message__close" v-if="showClose">
            <Icon icon="xmark" />
        </div>
    </div>
</template>
    
<script setup lang='ts'>
import { ref, onMounted, watch } from 'vue';
import type { MessageProps, MessageContext } from './types'
import RenderVNode from '../Common/RenderVnode';
import Icon from '@/components/Icon/Icon.vue';
import { getLastInstance } from './method'
defineOptions({
    name: 'XMessage'
})
const props = withDefaults(defineProps<MessageProps>(), {
    type: 'info',
    duration: 3000
})

const prevInstance = getLastInstance()
console.log('prev', prevInstance);



const visible = ref(false)

function startTimer() {
    if (props.duration === 0) {
        return
    }
    setTimeout(() => {
        visible.value = false
    }, props.duration)
}

watch(visible, (newValue) => {
    if (!newValue) {
        props.onDestroy()
    }
})

onMounted(() => {
    visible.value = true
    startTimer()
})

defineExpose({

})
</script>
    
<style>
    
</style>