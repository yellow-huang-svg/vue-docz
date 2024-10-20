<template>
  <div
    class="x-collapse-item"
    :class="{
      'is-disabled': disabled,
    }"
  >
    <div
      class="x-collapse-item__header"
      :class="{
        'is-disabled': disabled,
        'is-active': isActive,
      }"
      :id="`item-header-${name}`"
      @click="handleClick"
    >
      <slot name="title">{{ title }}</slot>
      <Icon icon="angle-right" class="header-angle"></Icon>
    </div>
    <Transition name="slide" v-on="transitionEvents">
        <div class="x-collapse-item__wrapper" v-show="isActive">
            <div
                class="x-collapse-item__content"
                :id="`item-content-${name}`"
                >
                    <slot />
            </div>
        </div>
        
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { inject, computed } from "vue";
import type { CollapseItemProps } from "./types";
import { collapseContextKey } from "./types";
import Icon from '@/components/Icon/Icon.vue'

defineOptions({
  name: "XCollapseItem",
});
const props = defineProps<CollapseItemProps>();

const collapseContext = inject(collapseContextKey);
const isActive = computed(() =>
  collapseContext?.activeNames.value.includes(props.name)
);
const handleClick = () => {
  if (props.disabled) {
    return;
  }
  collapseContext?.handleItemClick(props.name);
};

const transitionEvents: Record<string, (el: HTMLElement) => void> = {
    beforeEnter(el) {
        el.style.height = '0px'
        el.style.overflow = 'hidden'
    },
    enter(el) {
        el.style.height = `${el.scrollHeight}px`
    },
    afterEnter(el) {
        el.style.overflow = ''
        el.style.height = ''
    },
    beforeLeave(el) {
        el.style.overflow = 'hidden'
        el.style.height = `${el.scrollHeight}px`
    },
    leave(el) {
        el.style.height = '0px'
    },
    afterLeave(el) {
        el.style.overflow = ''
        el.style.height = ''
    }
}
</script>
