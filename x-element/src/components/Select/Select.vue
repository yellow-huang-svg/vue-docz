<template>
    <div 
        class="x-select"
        :class="{'is-disabled': disabled}"
        @click="toggleDropdown">
        <Tooltip
            placement="bottom-start"
            manual>
            <Input 
                v-model="innerValue"
                :disabled="disabled"
                :placeholder="placeholder">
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
import type { SelectProps, SelectEmits, SelectOption } from './types'
import Tooltip from '@/components/Tooltip/Tooltip.vue';
import Input from '@/components/Input/Input.vue';
import type { TooltipInstance } from '../Tooltip/types';
defineOptions({
    name: 'XSelect'
})
const props = defineProps<SelectProps>()
const emits = defineEmits<SelectEmits>()
const innerValue = ref('')
const tooltipRef = ref() as Ref<TooltipInstance>
const isDropdownShow = ref(false)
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
</script>
    
<style>
    
</style>