<template>
  <div class="overview-lab" role="group" aria-label="组件交互预览">
    <div class="lab-tile lab-button">
      <a class="lab-label" :href="withBase('/components/button.html')"><mouse-pointer-2 />Button</a>
      <div class="lab-button-stage vp-raw">
        <s-button :variant="variant" @click="copy(statement)">
          <component :is="copied ? Check : Copy" aria-hidden="true" />
          <span aria-live="polite">{{ copied ? '已复制' : '复制导入' }}</span>
        </s-button>
      </div>
      <fieldset class="lab-variants">
        <legend class="doc-visually-hidden">按钮变体</legend>
        <label v-for="option in variants" :key="option">
          <input v-model="variant" class="doc-visually-hidden" type="radio" name="overview-variant" :value="option" />
          <span>{{ option }}</span>
        </label>
      </fieldset>
      <label class="lab-variant-select">
        <select v-model="variant" aria-label="按钮变体"><option v-for="option in variants" :key="option" :value="option">{{ option }}</option></select>
        <chevron-down :size="12" aria-hidden="true" />
      </label>
    </div>
    <div class="lab-tile lab-switch">
      <a class="lab-label" :href="withBase('/components/switch.html')">Switch</a>
      <s-switch v-model="enabled" aria-label="开关预览" />
    </div>
    <div class="lab-tile lab-slider" role="group" aria-label="滑块预览">
      <div class="lab-line"><a class="lab-label" :href="withBase('/components/slider.html')">Slider</a><output>{{ amount?.[0] }}</output></div>
      <s-slider v-model="amount" :min="0" :max="100" :step="1" aria-label="滑块预览" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import { useClipboard } from '@vueuse/core'
import { Check, ChevronDown, Copy, MousePointer2 } from '@lucide/vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SSlider } from '@icecreamqaq/shadcn/slider'
import { SSwitch } from '@icecreamqaq/shadcn/switch'

const variants = ['default', 'outline', 'secondary'] as const
const variant = ref<typeof variants[number]>('default')
const enabled = ref(true)
const amount = ref([64])
const statement = 'import { SButton } from "@icecreamqaq/shadcn/button"'
const { copy, copied } = useClipboard({ legacy: true })
</script>
