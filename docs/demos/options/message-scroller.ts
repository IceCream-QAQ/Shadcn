import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import {
  SMessageScroller, SMessageScrollerButton, SMessageScrollerContent, SMessageScrollerItem,
  SMessageScrollerProvider, SMessageScrollerViewport,
} from '@icecreamqaq/shadcn/message-scroller'

export default defineComponent({
  components: {
    SButton, SMessageScroller, SMessageScrollerButton, SMessageScrollerContent,
    SMessageScrollerItem, SMessageScrollerProvider, SMessageScrollerViewport,
  },
  data() {
    return { messages: ['提交设计稿', '完成评审', '开始验收'] }
  },
})
