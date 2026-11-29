import { defineComponent } from 'vue'
import {
  SMenubar,
  SMenubarContent,
  SMenubarItem,
  SMenubarMenu,
  SMenubarRadioGroup,
  SMenubarRadioItem,
  SMenubarTrigger,
} from '@icecreamqaq/shadcn/menubar'

export default defineComponent({
  components: {
    SMenubar,
    SMenubarContent,
    SMenubarItem,
    SMenubarMenu,
    SMenubarRadioGroup,
    SMenubarRadioItem,
    SMenubarTrigger,
  },
  data() {
    return { documentName: '项目简报', view: '阅读' }
  },
})
