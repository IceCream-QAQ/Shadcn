import { defineComponent } from 'vue'
import { SInputGroup } from '@icecreamqaq/shadcn/input-group'

export default defineComponent({
  components: { SInputGroup },
  data() { return { notes: '核对附件与参考链接。' } },
})
