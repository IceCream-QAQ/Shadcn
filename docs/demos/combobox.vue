<template>
  <s-combobox v-model="city">
    <s-combobox-anchor as-child>
      <s-combobox-trigger as-child>
        <s-button type="button" variant="outline" class="sv:justify-between">
          {{ city || "选择城市" }} <span aria-hidden="true">⌄</span>
        </s-button>
      </s-combobox-trigger>
    </s-combobox-anchor>
    <s-combobox-list>
      <s-combobox-input aria-label="搜索城市" placeholder="搜索城市…" />
      <s-combobox-empty>没有匹配的城市</s-combobox-empty>
      <s-combobox-group>
        <s-combobox-item v-for="option in cities" :key="option" :value="option">
          {{ option }}
          <s-combobox-item-indicator aria-hidden="true">✓</s-combobox-item-indicator>
        </s-combobox-item>
      </s-combobox-group>
    </s-combobox-list>
  </s-combobox>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import {
  SCombobox, SComboboxAnchor, SComboboxEmpty, SComboboxGroup, SComboboxInput,
  SComboboxItem, SComboboxItemIndicator, SComboboxList, SComboboxTrigger,
} from "@icecreamqaq/shadcn/combobox"

const cities = ["上海", "杭州", "成都", "厦门"]
const city = ref("")
</script>
