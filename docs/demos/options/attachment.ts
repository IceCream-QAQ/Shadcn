import { defineComponent, useId } from 'vue'
import { FileText } from '@lucide/vue'
import { SAttachment } from '@icecreamqaq/shadcn/attachment'

export default defineComponent({
  components: { FileText, SAttachment },
  setup() {
    return { previewId: useId() }
  },
  data() {
    return { expanded: false, summary: '下周完成可用性测试，再确认发布日程。' }
  },
  computed: {
    downloadUrl() { return 'data:text/plain;charset=utf-8,' + encodeURIComponent(this.summary) },
  },
})
