import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SDrawer } from '@icecreamqaq/shadcn/drawer'

export default defineComponent({
  components: { SButton, SDrawer },
  data() {
    return { pages: 20 }
  },
})
