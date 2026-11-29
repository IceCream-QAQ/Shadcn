import { defineComponent } from 'vue'
import { SAvatar, SAvatarFallback } from '@icecreamqaq/shadcn/avatar'
import { SBubble, SBubbleContent } from '@icecreamqaq/shadcn/bubble'
import { SMessage, SMessageAvatar, SMessageContent, SMessageFooter, SMessageHeader } from '@icecreamqaq/shadcn/message'

export default defineComponent({
  components: {
    SAvatar, SAvatarFallback, SBubble, SBubbleContent, SMessage, SMessageAvatar,
    SMessageContent, SMessageFooter, SMessageHeader,
  },
})
