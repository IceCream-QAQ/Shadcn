<script setup lang="ts">
import { ref, watchEffect } from "vue"
import { applyThemePreset, createThemePreset, themeStyles } from "@icecreamqaq/shadcn/themes"
import "@icecreamqaq/shadcn/themes.css"

const style = ref("nova")
const customRadius = ref(false)
watchEffect(() => {
  const preset = createThemePreset(style.value)
  for (const mode of ["light", "dark"] as const) {
    preset.colors[mode] = { foreground: "#e2369c", "card-foreground": "#39aaca" }
  }
  if (customRadius.value) preset.parameters.radius = 12
  applyThemePreset(preset)
})
</script>

<template>
  <section id="preset-controls" style="color: #fafafa">
    <select v-model="style" aria-label="Test preset"><option v-for="item in themeStyles" :key="item.id" :value="item.id">{{ item.title }}</option></select>
    <label><input v-model="customRadius" type="checkbox" />Custom radius</label>
    <s-input aria-label="Standalone input" placeholder="Name" />
    <s-textarea aria-label="Standalone textarea" />
    <s-card title="Heading"><s-input aria-label="Card input" /></s-card>
    <s-button id="preset-button">Default</s-button>
    <s-button id="padded-button" class="sv:py-3">Extra padding</s-button>
    <div data-sv-style="new-york"><s-button id="nested-button">Nested New York</s-button></div>
    <s-select aria-label="Select" :options="[{ value: 'a', label: 'Alpha' }]" />
    <form id="grouped-selects">
      <s-button-group v-for="clearable in [false, true]" :key="String(clearable)">
        <s-button variant="outline">Before</s-button>
        <s-select :clearable="clearable" name="letter" aria-label="Letter" default-value="a" :options="[{ value: 'a', label: 'Alpha' }]" />
        <s-button variant="outline">After</s-button>
      </s-button-group>
    </form>
    <s-switch aria-label="Switch" />
    <s-switch aria-label="Explicit shadow" class="sv:shadow-xs" />
    <s-slider :model-value="[32]" aria-label="Slider" />
    <s-tabs default-value="a" :items="[{ value: 'a', label: 'One', content: 'First' }]" />
    <s-popover :open="true" :content-props="{ class: 'preset-popup' }">
      <template #trigger><button>Open popover</button></template>Content
    </s-popover>
  </section>
</template>
