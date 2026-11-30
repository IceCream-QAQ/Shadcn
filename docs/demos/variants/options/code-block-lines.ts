import { defineComponent } from 'vue'
import { SCodeBlock, type CodeBlockLineData } from '@icecreamqaq/shadcn/code-block'

export default defineComponent({
  components: { SCodeBlock },
  data() {
    const lines: CodeBlockLineData[] = [
      { variant: 'removed', text: "mode: 'draft'" },
      { variant: 'added', tokens: [{ content: "mode: 'release'" }] },
    ]
    return { lines }
  },
})
