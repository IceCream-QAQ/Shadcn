import { defineComponent, useTemplateRef } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { STour, STourStep } from '@icecreamqaq/shadcn/tour'

export default defineComponent({
  components: { SButton, STour, STourStep },
  setup() { return { product: useTemplateRef<HTMLElement>('product'), account: useTemplateRef<HTMLElement>('account') } },
  data: () => ({ step: 0 }),
})
