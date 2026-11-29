import type { InjectionKey } from "vue"

export interface PanelSize {
  order: () => number | undefined
  getSize: () => number | undefined
  resize: (value: number) => void
}
export const panelLayoutKey: InjectionKey<{
  register: (panel: PanelSize) => () => void
  initializingSize: (panel: PanelSize) => number | undefined
  applying: () => boolean
}> = Symbol("SResizablePanelGroup")
