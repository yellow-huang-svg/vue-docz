<template>
        <i class="x-icon" :class="{[`x-icon--${type}`] : type}" v-bind="$attrs" :style="customStyles">
            <font-awesome-icon v-bind="filteredProps" />
        </i>
</template>
    
<script setup lang='ts'>
import { omit } from 'lodash-es'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { IconProps } from './types';
import { computed } from 'vue';
defineOptions({
    name: 'XIcon',
    inheritAttrs: false
})
const props = defineProps<IconProps>()
const filteredProps = computed(() => omit(props, ['type', 'color']))

const customStyles = computed(() => {
    return props.color ? { color: props.color } : {}
})
</script>
    
<style>
    
</style>