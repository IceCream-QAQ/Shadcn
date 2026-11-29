export { default as SFormControl, default as FormControl } from "./FormControl.vue"
export { default as SFormDescription, default as FormDescription } from "./FormDescription.vue"
export { default as SFormItem, default as FormItem } from "./FormItem.vue"
export { default as SFormLabel, default as FormLabel } from "./FormLabel.vue"
export { default as SFormMessage, default as FormMessage } from "./FormMessage.vue"
export { FORM_ITEM_INJECTION_KEY } from "./injectionKeys.js"
import { Field as VeeField, Form as VeeForm } from "vee-validate"
import FormAdapter from "./Form.vue"
import FieldAdapter from "./FormField.vue"
// The adapters forward the original instance methods as well as the new model props.
export const SForm = FormAdapter as typeof FormAdapter & typeof VeeForm
export const SFormField = FieldAdapter as typeof FieldAdapter & typeof VeeField
export { SForm as Form, SFormField as FormField }
export { FieldArray as SFormFieldArray, FieldArray as FormFieldArray } from "vee-validate"
