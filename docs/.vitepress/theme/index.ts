import DefaultTheme from "vitepress/theme"
import type { Theme } from "vitepress"
import Layout from "./Layout.vue"
import ApiStyleCode from "./ApiStyleCode.vue"
import "@icecreamqaq/shadcn/style.css"
import "./style.css"

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) { app.component("ApiStyleCode", ApiStyleCode) },
} satisfies Theme
