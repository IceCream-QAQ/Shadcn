import { defineComponent } from 'vue'
import { SCodeBlock, SCodeBlockCopyButton } from '@icecreamqaq/shadcn/code-block'

export default defineComponent({
  components: { SCodeBlock, SCodeBlockCopyButton },
  data() {
    return { source: 'const title = "组件文档"\nconsole.log(title)' }
  },
})
