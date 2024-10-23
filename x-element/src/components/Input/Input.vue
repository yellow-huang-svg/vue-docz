<template>
    <div class="x-input"
        :class="{
            [`x-input--${type}`]: type,
            [`x-input--${size}`]: size,
            'is-disabled': disabled,
            'is-prepend': $slots.prepend,
            'is-append': $slots.append,
            'is-prefix': $slots.prefix,
            'is-suffix': $slots.suffix,
            'is-focus': $slots.focus,
        }">
        <!-- input -->
        <template v-if="type !== 'textarea'">
            <div class="x-input__prepend" v-if="$slots.prepend">
                <slot name="prepend" />
            </div>
            <div class="x-input__wrapper"></div>
            <span v-if="$slots.prefix" class="x-input__prefix">
                <slot name="prefix" />
            </span>
            <input :type="showPassword ? (passwordVisible ? 'text' : 'password') : type"
                class="X-input__inner"
                ref="inputRef"
                v-bind="attrs"
                :disabled="disabled"
                :readonly="readonly"
                :autocomplete="autocomplete"
                :placeholder="placeholder"
                :autofocus="autofocus"
                :form="form"
                v-model="innerValue"
                @input="handleInput"
                @change="handleChange"
                @focus="handleFocus"
                @blur="handleBlur" />
            <span v-if="$slots.suffix || showClear || showPasswordArea" class="x-input__suffix">
                <slot name="suffix" />
                <Icon icon="circle-xmark" @click="clear" v-if="showClear" class="x-input_clear" />
                <Icon icon="eye" @click="togglePasswordVisible" v-if="showPassword && passwordVisible" class="x-input_password" />
                <Icon icon="eye-slash" @click="togglePasswordVisible" v-if="showPassword && !passwordVisible" class="x-input_password" />
            </span>
            <span v-if="$slots.append" class="x-input__append">
                <slot name="append" />
            </span>
        </template>

        <!-- textarea -->
        <template v-else>
            <textarea 
                ref="inputRef"
                class="x-textarea__wrapper"
                v-bind="attrs"
                :disabled="disabled"
                :readonly="readonly"
                :autocomplete="autocomplete"
                :placeholder="placeholder"
                :autofocus="autofocus"
                :form="form"
                v-model="innerValue"
                @change="handleChange"
                @input="handleInput"
                @focus="handleFocus"
                @blur="handleBlur"></textarea>
        </template>
    </div>
</template>
    
<script setup lang='ts'>
import type { InputProps, InputEmits } from './types';
import { ref, watch, computed, useAttrs } from 'vue';
import { Ref } from "vue";
import Icon from '@/components/Icon/Icon.vue';
defineOptions({
    name: 'XInput',
    inheritAttrs: false
})

const props = withDefaults(defineProps<InputProps>(), {
    type: 'text',
    autocomplete: 'off'
})

const emits = defineEmits<InputEmits>()
const attrs = useAttrs()
const innerValue = ref(props.modelValue)
const isFocus = ref(false)
const passwordVisible = ref(false)
const inputRef = ref() as Ref<HTMLInputElement>

const showClear = computed(() => props.clearable && !props.disabled && !!innerValue.value && isFocus.value)
const showPasswordArea = computed(() => 
    props.showPassword && !props.disabled && !!innerValue.value
)
const togglePasswordVisible = () => {
    passwordVisible.value = !passwordVisible.value
}

const handleFocus = () => {
    isFocus.value = true
    emits('focus', event)
}
const handleBlur = () => {
    isFocus.value = false
    emits('blur', event)
}
const clear = () => {
    innerValue.value = ''
    emits('update:modelValue', '')
    emits('clear')
    emits('input', '')
    emits('change', '')
}
watch(innerValue, (newValue) => {
    innerValue.value = newValue
})
const handleInput = () => {
    emits('update:modelValue', innerValue.value)
    emits('input', innerValue.value)
}
const handleChange = () => {
    emits('change', innerValue.value)
}

defineExpose({
    ref: inputRef
})
</script>
    
<style>
    
</style>