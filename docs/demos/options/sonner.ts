import { defineComponent, useId } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SToaster, toast } from '@icecreamqaq/shadcn/sonner'

export default defineComponent({
  components: { SButton, SToaster },
  setup() {
    return { messageId: useId() }
  },
  data() {
    return { subscribed: false }
  },
  methods: {
    toggleSubscription() {
      const previous = this.subscribed
      this.subscribed = !previous
      toast.success(this.subscribed ? '已订阅发布通知' : '已取消订阅', {
        id: this.messageId,
        action: {
          label: '撤销',
          onClick: () => { this.subscribed = previous },
        },
      })
    },
  },
})
