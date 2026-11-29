import { defineComponent } from "vue"
import { SInputOtp, SInputOtpGroup, SInputOtpSeparator, SInputOtpSlot } from "@icecreamqaq/shadcn/input-otp"

export default defineComponent({
  components: { SInputOtp, SInputOtpGroup, SInputOtpSeparator, SInputOtpSlot },
  data() {
    return { length: 0 }
  },
})
