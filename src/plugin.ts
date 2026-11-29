import type { RegisteredComponents } from "./installer.js"

// Full installation opts the application into global template completions.
declare module "vue" {
  interface GlobalComponents extends RegisteredComponents {}
}

export { default } from "./installer.js"
