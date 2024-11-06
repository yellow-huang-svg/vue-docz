<template>
    <div class="x-form-item"
        :class="{
            'is-error': validateStatus.state === 'error',
            'is-success': validateStatus.state === 'success',
            'is-loading': validateStatus.loading,
            'is-required': isRequired
        }">
        <label for="" class="x-form-item__label">
            <slot name="label" :label="label">
                {{ label }}
            </slot>
        </label>
        <div class="x-form-item__content">
            <slot :validate="validate" />
            <div class="x-form-item__error-msg" v-if="validateStatus.state === 'error'">
                {{ validateStatus.errorMessage }}
            </div>
        </div>
    </div>
</template>
    
<script setup lang='ts'>
import type { FormItemProps, FormValidateFailure, FormItemContext, ValidateStatusProp } from './types'
import { inject, computed, reactive, provide, onMounted, onUnmounted } from 'vue';
import { isNil } from 'lodash-es'
import { formContextKey, formItemContextKey, FormItemInstance } from './types';
import Schema from 'async-validator'
defineOptions({
    name: 'XFormItem'
})
const props = defineProps<FormItemProps>()

const formContext = inject(formContextKey)
const validateStatus: ValidateStatusProp = reactive({
    state: 'init',
    errorMessage: '',
    loading: false
})
let initialValue: any = null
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

const getTriggeredRules = (trigger?: string) => {
    const rules = itemRules.value
    if (rules) {
        return rules.filter(rule => {
            if (!rule.trigger || !trigger) return true
            return rule.trigger && rule.trigger === trigger
        })
    } else {
        return []
    }
}

const isRequired = computed(() => {
    return itemRules.value.some(rule => rule.required)
})

const validate = async (trigger: string) => {
    const modelName = props.prop
    const triggeredRules = getTriggeredRules(trigger)
    if (triggeredRules.length === 0) {
        return true
    }
    if (modelName) {
        validateStatus.loading = true
        const validator = new Schema({
            [modelName]: triggeredRules
        })
        return validator.validate({[modelName]: innerValue.value})
            .then(() => {
                validateStatus.state = 'success'
            })
            .catch((e: FormValidateFailure) => {
                const { errors } = e
                validateStatus.state = 'error'
                validateStatus.errorMessage = (errors && errors.length > 0) ? errors[0].message || '' : ''
                console.log(e.errors);
                return Promise.reject(e)
            }).finally(() => {
                validateStatus.loading = false
            })
    }
}

const clearValidate = () => {
    validateStatus.state = 'init'
    validateStatus.errorMessage = ''
    validateStatus.loading = false
}

const resetField = () => {
    clearValidate()
    const model = formContext?.model
    if (model && props.prop && !isNil(model[props.prop])) {
        model[props.prop] = initialValue
    } else {
        return null
    }
}

const context: FormItemContext = {
    validate,
    prop: props.prop || '',
    clearValidate,
    resetField
}
provide(formItemContextKey, context)

onMounted(() => {
    if (props.prop) {
        formContext?.addField(context)
        initialValue = innerValue.value
    }
})

onUnmounted(() => {
    formContext?.removeField(context)
})

defineExpose<FormItemInstance>({
    validateStatus,
    validate,
    resetField,
    clearValidate
})
</script>
    
<style>
    
</style>