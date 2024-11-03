<template>
    <form class="x-form">
        <slot/>
    </form>
</template>
    
<script setup lang='ts'>
import type { FormProps} from './types'
import { formContextKey } from './types';
import { provide } from 'vue';
const props = defineProps<FormProps>()

defineOptions({
    name: 'XForm'
})

provide(formContextKey, props)
</script>
    
<style>
    
</style>