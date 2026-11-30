import type { Component, VNode } from "vue"
import type { ValueAble } from "./value-able.js"

// Vue's structural Component type also matches promises and arrays. Their own
// branches check the resolved type and the type of each node, respectively.
type DisplayComponent = Component & { then?: never; [Symbol.iterator]?: never }

export type DisplayValue = string | Component | VNode | VNode[]
export type DisplayAble = ValueAble<string> | ValueAble<DisplayComponent> | ValueAble<VNode> | ValueAble<VNode[]>
