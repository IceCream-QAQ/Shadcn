import { dequal } from "dequal"
import { computed, getCurrentInstance, nextTick, shallowRef, watch, watchEffect, type ShallowRef, type WritableComputedRef } from "vue"

/** A default is sampled once. A supplied value stays authoritative, even without a listener. */
export function useControllableState<T>(read: () => T | undefined, initial: () => T, update: (value: T) => void): WritableComputedRef<T> {
  const supplied = read()
  const internal: ShallowRef<T> = shallowRef(supplied === undefined ? initial() : supplied)
  watch(read, (value, previous) => {
    if (value === undefined && previous !== undefined) internal.value = previous
  }, { flush: "sync" })
  return computed({
    get() {
      const value = read()
      return value === undefined ? internal.value : value
    },
    set(value: T) {
      if (read() === undefined) internal.value = value
      update(value)
    },
  })
}

/** Reka's multi-input controls keep a writable draft. Give them a fresh snapshot after a rejected edit. */
export function useArrayInputModel<T extends unknown[]>(
  read: () => T | null | undefined,
  initial: () => T | undefined,
  notify: (value: T) => void,
) {
  const copy = (items: T | null | undefined) => (items?.slice() ?? []) as T
  const value: ShallowRef<T> = shallowRef(copy(initial()))
  let restoring = false
  watchEffect(() => {
    const supplied = read()
    if (supplied !== undefined) value.value = copy(supplied)
  }, { flush: "sync" })
  function update(draft: T) {
    if (read() === undefined) value.value = draft
    notify(draft)
    if (read() === undefined) return
    nextTick(() => {
      const supplied = read()
      if (supplied === undefined || dequal(draft, supplied ?? [])) return
      restoring = true
      value.value = copy(supplied)
      nextTick(() => { restoring = false })
    })
  }
  return { value, update, isRestoring: () => restoring }
}

/** Native controls edit the DOM before emitting. Reconcile it if a controlled parent declines an edit. */
export function useNativeModel<T>(read: () => T | undefined, initial: () => T, update: (value: T) => void) {
  const instance = getCurrentInstance()
  return useControllableState(read, initial, (value) => {
    update(value)
    if (read() !== undefined) nextTick(() => {
      if (!Object.is(read(), value)) instance?.proxy?.$forceUpdate()
    })
  })
}
