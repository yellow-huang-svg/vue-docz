<template>
        <i class="x-icon" :class="{[`x-icon--${type}`] : type}">
            <font-awesome-icon v-bind="$props" />
        </i>
</template>
    
<script setup lang='ts'>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { IconProps } from './types';
defineOptions({
    name: 'XIcon',
    inheritAttrs: false
})
defineProps<IconProps>()
</script>
    
<style>
    
</style>