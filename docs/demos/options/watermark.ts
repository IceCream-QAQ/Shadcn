import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SWatermark } from '@icecreamqaq/shadcn/watermark'

export default defineComponent({
  components: { SButton, SWatermark },
  data: () => ({ visible: true }),
})
