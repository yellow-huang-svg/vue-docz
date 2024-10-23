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
                :disabled="disabled"
                v-model="innerValue"
                @input="handleInput"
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
                class="x-textarea__wrapper" 
                :disabled="disabled"
                v-model="innerValue"
                @input="handleInput"
                @focus="handleFocus"
                @blur="handleBlur"></textarea>
        </template>
    </div>
</template>
    
<script setup lang='ts'>
import type { InputProps, InputEmits } from './types';
import { ref, watch, computed } from 'vue';
import Icon from '@/components/Icon/Icon.vue';
defineOptions({
    name: 'XInput'
})

const props = withDefaults(defineProps<InputProps>(), {
    type: 'text'
})

const emits = defineEmits<InputEmits>()
const innerValue = ref(props.modelValue)
const isFocus = ref(false)
const passwordVisible = ref(false)

const showClear = computed(() => props.clearable && !props.disabled && !!innerValue.value && isFocus.value)
const showPasswordArea = computed(() => 
    props.showPassword && !props.disabled && !!innerValue.value
)
const togglePasswordVisible = () => {
    passwordVisible.value = !passwordVisible.value
}

const handleFocus = () => {
    isFocus.value = true
}
const handleBlur = () => {
    isFocus.value = false
}
const clear = () => {
    innerValue.value = ''
    emits('update:modelValue', '')
}
watch(innerValue, (newValue) => {
    innerValue.value = newValue
})
const handleInput = () => {
    emits('update:modelValue', innerValue.value)
} 
</script>
    
<style>
    
</style>