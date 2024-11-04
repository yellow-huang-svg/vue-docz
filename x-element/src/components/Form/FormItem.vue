<template>
    <div class="x-form-item"
        :class="{
            'is-error': validateStatus.state === 'error',
            'is-success': validateStatus.state === 'success',
            'is-loading': validateStatus.loading,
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
        {{ innerValue }}
        {{ itemRules }}
        <button @click.prevent="validate"> Validator </button>
    </div>
</template>
    
<script setup lang='ts'>
import type { FormItemProps, FormValidateFailure, FormItemContext } from './types'
import { inject, computed, reactive, provide } from 'vue';
import { isNil } from 'lodash-es'
import { formContextKey, formItemContextKey } from './types';
import Schema from 'async-validator'
defineOptions({
    name: 'XFormItem'
})
const props = defineProps<FormItemProps>()

const formContext = inject(formContextKey)
const validateStatus = reactive({
    state: 'init',
    errorMessage: '',
    loading: false
})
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

const validate = () => {
    const modelName = props.prop
    if (modelName) {
        validateStatus.loading = true
        const validator = new Schema({
            [modelName]: itemRules.value
        })
        validator.validate({[modelName]: innerValue.value})
            .then(() => {
                validateStatus.state = 'success'
            })
            .catch((e: FormValidateFailure) => {
                const { errors } = e
                validateStatus.state = 'error'
                validateStatus.errorMessage = (errors && errors.length > 0) ? errors[0].message || '' : ''
                console.log(e.errors);
            }).finally(() => {
                validateStatus.loading = false
            })
    }
}

const context: FormItemContext = {
    validate
}
provide(formItemContextKey, context)
</script>
    
<style>
    
</style>