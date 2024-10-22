<template>
  <Transition :name="transitionName" @enter="updateHeight" @after-leave="destroyComponent">
    <div
      class="x-message"
      ref="messageRef"
      :style="cssStyle"
      v-show="visible"
      @mouseenter="clearTimer"
      @mouseleave="startTimer"
      :class="{
        [`x-message--${type}`]: type,
        'is-close': showClose,
      }"
      role="alert"
    >
      <div class="x-message__content">
        <slot>
          <RenderVNode :vNode="message" v-if="message"></RenderVNode>
        </slot>
      </div>
      <div class="x-message__close" v-if="showClose">
        <Icon @click.stop="visible = false" icon="xmark" />
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import {
  ref,
  onMounted,
  watch,
  computed,
  nextTick,
  getCurrentInstance,
} from "vue";
import type { MessageProps, MessageContext } from "./types";
import RenderVNode from "../Common/RenderVnode";
import Icon from "@/components/Icon/Icon.vue";
import { getLastInstance, getLastBottomOffset } from "./method";
import useEventListener from "../../hooks/useEventListener";
defineOptions({
  name: "XMessage",
});
const props = withDefaults(defineProps<MessageProps>(), {
  type: "info",
  offset: 20,
  zIndex: 2000,
  transitionName: "fade-up",
  duration: 3000,
});

const messageRef = ref<HTMLDivElement>();
const instance = getCurrentInstance();
// 计算偏移高度
// 这个div的高度
const height = ref(0);
// 上一个实例的最下面的坐标数字，第一个是0
const lastOffset = computed(() => getLastBottomOffset(props.id));
// 这个元素应该使用的top
const topOffset = computed(() => props.offset + lastOffset.value);
// 这个元素为下一个元素预留 offset，也就是它最低端bottom的值
const bottomOffset = computed(() => height.value + topOffset.value);

const cssStyle = computed(() => ({
  top: topOffset.value + "px",
  zIndex: props.zIndex,
}));

const visible = ref(false);
let timer: any;

function startTimer() {
  if (props.duration === 0) {
    return;
  }
  timer = setTimeout(() => {
    visible.value = false;
  }, props.duration);
}

function clearTimer() {
  clearTimeout(timer);
}

// watch(visible, (newValue) => {
//   if (!newValue) {
//     props.onDestroy();
//   }
// });

onMounted(async () => {
  visible.value = true;
  startTimer();
//   await nextTick();
//   height.value = messageRef.value!.getBoundingClientRect().height;

});
function keydown(e: Event) {
  const event = e as KeyboardEvent;
  if (event.code === "Escape") {
    visible.value = false;
  }
}
useEventListener(document, "keydown", keydown);

function destroyComponent() {
    props.onDestroy()
}
function updateHeight() {
    height.value = messageRef.value!.getBoundingClientRect().height;
}
defineExpose({
  bottomOffset,
  visible,
});
</script>

<style></style>
