<script setup lang="ts">
import Dropdown from '@/components/Dropdown/Dropdown.vue'
import Tooltip from '@/components/Tooltip/Tooltip.vue';
import Button from '@/components/Button/Button.vue';
import Collapse from '@/components/Collapse/Collapse.vue';
import Item from '@/components/Collapse/CollapseItem.vue';
import { ref, onMounted, h } from 'vue';
import type { ButtonInstance } from './components/Button/types';
import type { TooltipInstance } from './components/Tooltip/types';
import Icon from '@/components/Icon/Icon.vue'
import { Options } from '@popperjs/core'
import { createMessage } from '@/components/Message/method'

import { MenuOption } from '@/components/Dropdown/types'
const buttonRef = ref<ButtonInstance | null>(null)
const tooltipRef = ref<TooltipInstance | null>(null)
const size = ref<any>('3x')
const openedValue = ref(['a'])
const trigger = ref<any>('click')

const options: MenuOption[] = [
  { key: 1, label: h('b', 'this is bold') },
  { key: 2, label: 'item2', disabled: true },
  { key: 3, label: 'item3', divided: true },
  { key: 4, label: 'item4' }
]

onMounted(() => {
  createMessage({ message: 'hello world', duration: 0, type: 'danger'})
  createMessage({ message: 'hello world11111111111', duration: 0, showClose: true})
  createMessage({ message: 'hello', duration: 3000})
  if (buttonRef.value) {
    console.log('buttonRef', buttonRef.value.ref)
  }
  setTimeout(() => {
    openedValue.value = ['a', 'b']
    size.value = '2x'
  }, 2000)
})

const open = () => {
  tooltipRef.value?.show()
}

const hide = () => {
  tooltipRef.value?.hide()
}

</script>

<template>
  <header>
    <Dropdown placement="right" :trigger="trigger" :menu-options="options" :open-delay="500" :close-delay="500">
      <img  alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />
      <template #content>
        <div>
          hello tooltip
        </div>
      </template>
    </Dropdown>
  </header>
  <Icon icon="fa-solid fa-user-secret" :size="size" type="danger"></Icon>
  <main>
    <Button ref="buttonRef" @click="open">Test Button</Button>
    <Button plain @click="hide">Plain Button</Button>
    <Button round>Round Button</Button>
    <Button circle>X</Button>
    <Button disabled>Disabled Button</Button><br/><br/>
    <Button type="primary">Primary</Button>
    <Button type="success">Success</Button>
    <Button type="info">Info</Button>
    <Button type="warning">Warning</Button>
    <Button type="danger">Danger</Button><br/><br/>
    <Button type="primary" plain>Primary</Button>
    <Button type="success" plain>Success</Button>
    <Button type="info" plain>Info</Button>
    <Button type="warning" plain>Warning</Button>
    <Button type="danger" plain>Danger</Button><br/><br/>
    <Button size="large">Large</Button>
    <Button size="small">Small</Button><br/><br/>
    <Button size="large" loading>Loading</Button>
    <Button size="large" icon="arrow-up">Icon</Button><br/><br/> 
    <Collapse v-model="openedValue" accordion>
      <Item name="a" title="Title A">
        <h1>headline title</h1>
        <div> this is content a aaa </div>
      </Item>
      <Item name="b" title="Title B">
        <div> this is bbbbb test </div>
      </Item>
      <Item name="c" title="Disabled Title" disabled>
        <div> this is cccc test </div>
      </Item>
    </Collapse>
    {{ openedValue }}
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    border: 1px solid red;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
