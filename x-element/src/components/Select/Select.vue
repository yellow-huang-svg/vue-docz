<template>
    <div 
        class="x-select"
        :class="{'is-disabled': disabled}"
        @click="toggleDropdown">
        <Tooltip
            placement="bottom-start"
            manual
            :popperOptions="popperOptions">
            <Input 
                v-model="states.inputValue"
                :disabled="disabled"
                :placeholder="placeholder"
                readonly>
            </Input>
            <template #content>
                <ul class="x-select__menu">
                    <template v-for="(item, index) in options" :key="index">
                        <li 
                            class="x-select__menu-item"
                            :class="{'is-disabled': item.disabled, 'is-selected': states.selectedOption?.value === item.value }"
                            :id="`select-item-${item.value}`"
                            @click.stop="itemSelect(item)"
                        >
                            {{item.label}}
                        </li>
                    </template>
                </ul>
            </template>
        </Tooltip>
    </div>
</template>
    
<script setup lang='ts'>
import { ref, reactive, Ref } from "vue";
import type { SelectProps, SelectEmits, SelectOption, SelectStates } from './types'
import Tooltip from '@/components/Tooltip/Tooltip.vue';
import Input from '@/components/Input/Input.vue';
import type { TooltipInstance } from '../Tooltip/types';

const findOption = (value: string) => {
    const option = props.options.find(option => option.value === value)
    return option ? option : null
}
defineOptions({
    name: 'XSelect'
})
const props = defineProps<SelectProps>()
const emits = defineEmits<SelectEmits>()
const initialOption = findOption(props.modelValue)
const states = reactive<SelectStates>({
    inputValue: initialOption ? initialOption.label : '',
    selectedOption: initialOption
})
const tooltipRef = ref() as Ref<TooltipInstance>
const isDropdownShow = ref(false)
const popperOptions = {
    modifiers: [
        {
            name: 'offset',
            options: {
                offset: [0, 9]
            }
        },
        {
            name: 'sameWidth',
            enabled: true,
            fn: ({ state } : {state: any}) => {
                state.style.popper.width = `${state.rects.reference.width}px`
            },
            phase: 'beforeWrite',
            requires: ['computeStyles']
        }
    ]
}

const controlDropdown = (show: boolean) => {
    if (show) {
        tooltipRef.value.show()
    } else {
        tooltipRef.value.hide()
    }
    isDropdownShow.value = show
    emits('visible-change', show)
}

const toggleDropdown = () => {
    if (props.disabled) return
    if (isDropdownShow.value) {
        controlDropdown(false)
    } else {
        controlDropdown(true)
    }
}

const itemSelect = (e: SelectOption) => {
    if (e.disabled) return
    states.inputValue = e.label
    states.selectedOption = e
    emits('change', e.value)
    emits('update:modelValue', e.value)
    controlDropdown(false)
}
</script>
    
<style>
    
</style>