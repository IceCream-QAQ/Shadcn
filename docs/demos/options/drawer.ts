import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import {
  SDrawer,
  SDrawerClose,
  SDrawerContent,
  SDrawerDescription,
  SDrawerFooter,
  SDrawerHeader,
  SDrawerTitle,
  SDrawerTrigger,
} from '@icecreamqaq/shadcn/drawer'

export default defineComponent({
  components: {
    SButton,
    SDrawer,
    SDrawerClose,
    SDrawerContent,
    SDrawerDescription,
    SDrawerFooter,
    SDrawerHeader,
    SDrawerTitle,
    SDrawerTrigger,
  },
  data() {
    return { pages: 20 }
  },
})
