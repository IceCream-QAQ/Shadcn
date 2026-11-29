<template>
  <div class="color-field">
    <div class="color-field-row">
      <label :for="id" class="color-label">{{ label }}<small v-if="showToken">--sv-{{ token }}</small></label>
      <div class="color-inputs" :class="{ invalid }">
        <label class="native-picker" :title="'选择' + label">
          <span :style="{ backgroundColor: value }" />
          <input type="color" :value="value.slice(0, 7)" :aria-label="'选择' + label" @input="pick" />
        </label>
        <input :id="id" class="hex" type="text" spellcheck="false" autocomplete="off" autocapitalize="characters"
          :value="draft" :aria-label="label + ' HEX'" :aria-invalid="invalid"
          :aria-describedby="invalid ? id + '-error' : undefined" @input="edit"
          @blur="commit" @keydown.enter.prevent="commit" @keydown.esc="cancel" />
      </div>
    </div>
    <p v-if="invalid" :id="id + '-error'" role="status">请输入 6 或 8 位 HEX，例如 #1677FF。</p>
  </div>
</template>

<script setup lang="ts">
import { ref, useId, watch } from 'vue'

const props = defineProps<{ label: string, token: string, value: string, showToken?: boolean }>()
const emit = defineEmits<{ change: [value: string] }>()
const id = useId()
const draft = ref(props.value.toUpperCase())
const invalid = ref(false)

function parseHex(value: string) {
  const text = value.trim().replace(/^#/, '')
  return /^(?:[\da-f]{6}|[\da-f]{8})$/i.test(text) ? '#' + text.toUpperCase() : undefined
}

function apply(value: string) {
  invalid.value = false
  if (props.value.toUpperCase() !== value) emit('change', value)
}

function edit(event: Event) {
  draft.value = (event.target as HTMLInputElement).value
  const value = parseHex(draft.value)
  if (value) apply(value)
}

function commit() {
  const value = parseHex(draft.value)
  if (!value) {
    invalid.value = true
    return
  }
  draft.value = value
  apply(value)
}

function cancel(event: KeyboardEvent) {
  if (!invalid.value && draft.value.toUpperCase() === props.value.toUpperCase()) return
  event.stopPropagation()
  draft.value = props.value.toUpperCase()
  invalid.value = false
}

function pick(event: Event) {
  // The native RGB picker only edits the first six digits. Preserve the alpha channel.
  const value = (event.target as HTMLInputElement).value.toUpperCase() + props.value.slice(7).toUpperCase()
  draft.value = value
  apply(value)
}

watch(() => props.value, value => {
  if (parseHex(draft.value) !== value.toUpperCase()) draft.value = value.toUpperCase()
  invalid.value = false
})
</script>

<style scoped>
.color-field-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 2.35rem;
  gap: .5rem;
}
.color-label {
  display: grid;
  gap: .15rem;
  color: var(--vp-c-text-1);
  font-size: .875rem;
  line-height: 1.35;
}
.color-label small {
  color: var(--vp-c-text-2);
  font: .72rem/1.3 var(--vp-font-family-mono);
}
.color-inputs {
  display: flex;
  align-items: center;
  overflow: hidden;
  width: 8rem;
  border: 1px solid var(--vp-c-border);
  border-radius: .45rem;
  background: var(--vp-c-bg);
}
.color-inputs:focus-within {
  border-color: var(--vp-c-brand-1);
  outline: 2px solid var(--vp-c-brand-soft);
}
.color-inputs.invalid {
  border-color: var(--vp-c-danger-1);
}
.native-picker {
  position: relative;
  flex: none;
  width: 2rem;
  height: 1.95rem;
  cursor: pointer;
}
.native-picker::before, .native-picker span {
  position: absolute;
  inset: .38rem;
  border-radius: .26rem;
}
.native-picker::before {
  content: '';
  background: repeating-conic-gradient(#fff 0 25%, #b9bdc4 0 50%) 50% / 8px 8px;
}
.native-picker span {
  box-shadow: inset 0 0 0 1px #1112;
}
.native-picker input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}
.native-picker:focus-within {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -3px;
  border-radius: .4rem;
}
.hex {
  width: 100%;
  min-width: 0;
  padding: .36rem .35rem .36rem 0;
  color: var(--vp-c-text-1);
  font: .81rem/1.4 var(--vp-font-family-mono);
  outline: 0;
  background: transparent;
}
.color-field p {
  margin: .2rem 0 0;
  color: var(--vp-c-danger-1);
  font-size: .8rem;
  line-height: 1.4;
}
@media (pointer: coarse) {
  .color-field-row {
    min-height: 2.75rem;
  }
  .native-picker {
    width: 2.3rem;
    height: 2.45rem;
  }
  .hex {
    font-size: 1rem;
  }
  .color-inputs {
    width: 9.35rem;
  }
}
</style>
