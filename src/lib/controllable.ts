import { computed, getCurrentInstance, nextTick, shallowRef, watch, type ShallowRef, type WritableComputedRef } from "vue"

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
