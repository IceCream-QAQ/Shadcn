import { defineComponent, useId } from 'vue'
import { FileText } from '@lucide/vue'
import {
  SAttachment, SAttachmentContent, SAttachmentDescription, SAttachmentMedia, SAttachmentTitle, SAttachmentTrigger,
} from '@icecreamqaq/shadcn/attachment'

export default defineComponent({
  components: {
    FileText, SAttachment, SAttachmentContent, SAttachmentDescription, SAttachmentMedia,
    SAttachmentTitle, SAttachmentTrigger,
  },
  setup() {
    return { previewId: useId() }
  },
  data() {
    return { expanded: false }
  },
})
