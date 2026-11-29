import { defineComponent } from 'vue'
import {
  SCodeBlock, SCodeBlockActions, SCodeBlockContent, SCodeBlockCopyButton, SCodeBlockHeader, SCodeBlockTitle,
} from '@icecreamqaq/shadcn/code-block'

export default defineComponent({
  components: {
    SCodeBlock, SCodeBlockActions, SCodeBlockContent, SCodeBlockCopyButton, SCodeBlockHeader, SCodeBlockTitle,
  },
  data() {
    return { source: 'const title = "组件文档"\nconsole.log(title)' }
  },
})
