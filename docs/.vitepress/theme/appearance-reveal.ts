import { nextTick, onScopeDispose, type Ref } from "vue"

export function useAppearanceReveal(isDark: Ref<boolean>) {
  let active: { dark: boolean; transition: ViewTransition } | undefined

  function clear() {
    active = undefined
    const root = document.documentElement
    root.classList.remove("doc-appearance-reveal")
    root.style.removeProperty("--doc-reveal-origin")
    root.style.removeProperty("--doc-reveal-radius")
  }

  function stop() {
    if (!active) return
    active.transition.skipTransition()
    clear()
  }
  onScopeDispose(stop)

  return (event: MouseEvent, dark = !(active?.dark ?? isDark.value)) => {
    if (dark === (active?.dark ?? isDark.value)) return
    stop()
    if (dark === isDark.value) return

    const button = event.currentTarget
    if (!(button instanceof Element) || typeof document.startViewTransition !== "function"
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      isDark.value = dark
      return
    }

    const rect = button.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)))
    const root = document.documentElement
    try {
      const transition = document.startViewTransition(() => {
        // A skipped transition still runs its callback. Only apply the latest request.
        if (active?.transition !== transition) return
        root.style.setProperty("--doc-reveal-origin", `${x}px ${y}px`)
        root.style.setProperty("--doc-reveal-radius", `${radius}px`)
        root.classList.add("doc-appearance-reveal")
        isDark.value = dark
        return nextTick()
      })
      active = { dark, transition }
      void transition.ready.catch(() => {}) // Skipping a snapshot rejects ready.
      const finish = () => { if (active?.transition === transition) clear() }
      void transition.finished.then(finish, finish)
    } catch {
      clear()
      isDark.value = dark
    }
  }
}
