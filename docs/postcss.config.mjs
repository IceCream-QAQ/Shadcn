import { postcssIsolateStyles } from "vitepress"

export default {
  plugins: [postcssIsolateStyles({
    includeFiles: [/[/\\]styles[/\\]base\.css$/, /[/\\]styles[/\\]components[/\\]vp-(doc|code)\.css$/],
  })],
}
