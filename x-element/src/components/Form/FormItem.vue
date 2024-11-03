<template>
    <div class="x-form-item">
        <label for="" class="x-form-item__label">
            <slot name="label" :label="label">
                {{ label }}
            </slot>
        </label>
        <div class="x-form-item__content">
            <slot />
        </div>
        {{ innerValue - itemRules }}
    </div>
</template>
    
<script setup lang='ts'>
import type { FormItemProps } from './types'
import { inject, computed } from 'vue';
import { isNil } from 'lodash-es'
import { formContextKey } from './types';
defineOptions({
    name: 'XFormItem'
})
const props = defineProps<FormItemProps>()

const formContext = inject(formContextKey)

const innerValue = computed(() => {
    const model = formContext?.model
    if (model && props.prop && !isNil(model[props.prop])) {
        return model[props.prop]
    } else {
        return null
    }
})

const itemRules = computed(() => {
    const rules = formContext?.rules
    if (rules && props.prop && rules[props.prop]) {
        return rules[props.prop]
    } else {
        return []
    }
})
</script>
    
<style>
    
</style>