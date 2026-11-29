import { defineComponent } from 'vue'
import { Check as CheckIcon } from '@lucide/vue'
import {
  STrace, STraceCollapsible, STraceCollapsibleContent, STraceCollapsibleTrigger,
  STraceDescription, STraceIcon, STraceLine, STraceTitle,
} from '@icecreamqaq/shadcn/trace'

export default defineComponent({
  components: {
    CheckIcon, STrace, STraceCollapsible, STraceCollapsibleContent, STraceCollapsibleTrigger,
    STraceDescription, STraceIcon, STraceLine, STraceTitle,
  },
})
