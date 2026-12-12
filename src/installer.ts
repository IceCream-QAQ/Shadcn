import type { App, Plugin } from "vue"
import * as library from "./components/index.js"
import { installLocale, type ShadcnOptions } from "./locale/context.js"

// The public S + PascalCase namespace is reserved for Vue components.
type ComponentName = Extract<keyof typeof library, `S${Capitalize<string>}`>
export type RegisteredComponents = Pick<typeof library, ComponentName>

function isComponentName(name: string): name is ComponentName {
  return /^S[A-Z]/.test(name)
}

const ShadcnVue: Plugin<[options?: ShadcnOptions]> = {
  install(app: App, options?: ShadcnOptions) {
    installLocale(app, options)
    for (const name of Object.keys(library)) {
      if (isComponentName(name)) app.component(name, library[name])
    }
  },
}

export default ShadcnVue
