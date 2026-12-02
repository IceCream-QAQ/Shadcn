import { defineComponent } from 'vue'
import { STextarea } from '@icecreamqaq/shadcn/textarea'

export default defineComponent({
  components: { STextarea },
  data() { return { notes: '核对附件与参考链接。' } },
})
