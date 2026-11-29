import { defineComponent } from 'vue'
import { SAspectRatio } from '@icecreamqaq/shadcn/aspect-ratio'
import { SButton } from '@icecreamqaq/shadcn/button'

export default defineComponent({
  components: { SAspectRatio, SButton },
  data() {
    return { wide: true }
  },
})
