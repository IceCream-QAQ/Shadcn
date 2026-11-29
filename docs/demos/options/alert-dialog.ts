import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import {
  SAlertDialog,
  SAlertDialogAction,
  SAlertDialogCancel,
  SAlertDialogContent,
  SAlertDialogDescription,
  SAlertDialogFooter,
  SAlertDialogHeader,
  SAlertDialogTitle,
  SAlertDialogTrigger,
} from '@icecreamqaq/shadcn/alert-dialog'

export default defineComponent({
  components: {
    SButton,
    SAlertDialog,
    SAlertDialogAction,
    SAlertDialogCancel,
    SAlertDialogContent,
    SAlertDialogDescription,
    SAlertDialogFooter,
    SAlertDialogHeader,
    SAlertDialogTitle,
    SAlertDialogTrigger,
  },
  data() {
    return { archived: false }
  },
})
