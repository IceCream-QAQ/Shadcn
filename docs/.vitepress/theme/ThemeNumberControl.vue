<template>
  <div class="number-control">
    <div class="number-heading">
      <label :for="id">{{ label }}</label>
      <span class="number-box">
        <input type="number" :value="draft" :min="min" :max="max" step="1"
          :aria-label="label + '数值'" inputmode="numeric" @input="edit" @blur="commit" @keydown.enter.prevent="commit" />
        <span aria-hidden="true">{{ unit }}</span>
      </span>
    </div>
    <input :id="id" class="number-slider" type="range" :value="value" :min="min" :max="max" step="1"
      :aria-valuetext="value + unit" @input="setRange" />
    <div class="number-limits" aria-hidden="true"><span>{{ min }}{{ unit }}</span><span>{{ max }}{{ unit }}</span></div>
  </div>
</template>

<script setup lang="ts">
import { ref, useId, watch } from 'vue'

const props = defineProps<{ label: string, value: number, min: number, max: number, unit: '%' | 'px' }>()
const emit = defineEmits<{ change: [value: number] }>()
const id = useId()
const draft = ref(String(props.value))
watch(() => props.value, value => { draft.value = String(value) })

function edit(event: Event) {
  const input = event.target as HTMLInputElement
  draft.value = input.value
  if (input.value && input.validity.valid) emit('change', input.valueAsNumber)
}
function commit() {
  const entered = draft.value.trim() ? Number(draft.value) : NaN
  const value = Number.isFinite(entered)
    ? Math.min(props.max, Math.max(props.min, Math.round(entered))) : props.value
  draft.value = String(value)
  if (props.value !== value) emit('change', value)
}
function setRange(event: Event) {
  const value = (event.target as HTMLInputElement).valueAsNumber
  draft.value = String(value)
  emit('change', value)
}
</script>

<style scoped>
.number-heading, .number-limits {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .5rem;
}
.number-heading label {
  font-size: .875rem;
  font-weight: 600;
}
.number-box {
  display: inline-flex;
  align-items: center;
  gap: .22rem;
  padding: .22rem .55rem;
  border: 1px solid var(--vp-c-border);
  border-radius: .45rem;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font: .78rem/1.5 var(--vp-font-family-mono);
}
.number-box:focus-within {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
}
.number-box input {
  width: 3ch;
  text-align: right;
  color: var(--vp-c-text-1);
  outline: 0;
  font: inherit;
  -moz-appearance: textfield;
  appearance: textfield;
}
.number-box input::-webkit-inner-spin-button {
  -webkit-appearance: none;
}
.number-slider {
  display: block;
  width: 100%;
  height: 1.8rem;
  margin: .55rem 0 0;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}
.number-slider:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
}
.number-limits {
  color: var(--vp-c-text-2);
  font: .74rem/1.4 var(--vp-font-family-mono);
}
@media (pointer: coarse) {
  .number-box {
    min-height: 2.6rem;
    font-size: 1rem;
  }
  .number-slider {
    height: 2.5rem;
  }
}
</style>
