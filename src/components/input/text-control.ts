import {
  defineComponent, getCurrentInstance, h, normalizeClass, onBeforeUpdate, onUpdated, vModelText, withDirectives,
  type ComponentObjectPropsOptions, type DefineSetupFnComponent, type HTMLAttributes, type InputHTMLAttributes, type SlotsType, type TextareaHTMLAttributes, type VNode,
} from "vue"
import { cn } from "../../lib/cn.js"
import { useNativeModel } from "../../lib/controllable.js"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import { addonPositions, renderTextControlFrame, type AddonPosition } from "./text-control-frame.js"

type NativeAttributes = { input: InputHTMLAttributes; textarea: TextareaHTMLAttributes }
type TextValue = string | number
type AddonProps = Partial<Record<AddonPosition, DisplayAble>>
type EditorProps = AddonProps & {
  modelValue?: TextValue
  defaultValue?: TextValue
  class?: HTMLAttributes["class"]
}
type TextProps<A> = EditorProps & Omit<A, keyof EditorProps>
// Only these props are consumed. Vue leaves all native attributes and listeners in attrs.
const editorProps = {
  modelValue: [String, Number], defaultValue: [String, Number], class: null,
  prefix: null, suffix: null, top: null, bottom: null,
} satisfies ComponentObjectPropsOptions<EditorProps>
type ValueScope = { value: TextValue; updateValue: (value: TextValue) => void }
type ControlBindings<A> = Omit<A, keyof AddonProps> & {
  modelValue: TextValue
  "onUpdate:modelValue": ValueScope["updateValue"]
}
type TextSlots<A> = Partial<Record<AddonPosition, (scope: ValueScope) => VNode[]>> & {
  control?(scope: ValueScope & { controlProps: ControlBindings<A> }): VNode[]
}
type TextEmits = { "update:modelValue": (value: TextValue) => void }
export type TextControlComponent<Tag extends keyof NativeAttributes> =
  DefineSetupFnComponent<TextProps<NativeAttributes[Tag]>, TextEmits, SlotsType<TextSlots<NativeAttributes[Tag]>>>

const baseClass = "sv:border-input sv:placeholder:text-muted-foreground sv:selection:bg-primary sv:selection:text-primary-foreground sv:dark:bg-input/30 sv:w-full sv:min-w-0 sv:rounded-md sv:border sv:bg-transparent sv:px-3 sv:text-base sv:shadow-xs sv:transition-[color,box-shadow] sv:outline-none sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:focus-visible:ring-3 sv:aria-invalid:border-destructive sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:disabled:cursor-not-allowed sv:disabled:opacity-50 sv:md:text-sm"
const nativeClass = {
  input: "sv:h-9 sv:py-1 sv:disabled:pointer-events-none sv:file:inline-flex sv:file:h-7 sv:file:border-0 sv:file:bg-transparent sv:file:text-sm sv:file:font-medium sv:file:text-foreground",
  textarea: "sv:flex sv:min-h-16 sv:py-2",
}
const innerClass = "sv:rounded-none sv:border-0 sv:shadow-none sv:bg-transparent sv:dark:bg-transparent sv:focus-visible:ring-0"

export function createTextControl<Tag extends keyof NativeAttributes>(tag: Tag): TextControlComponent<Tag> {
  type Attrs = NativeAttributes[Tag]
  return defineComponent<TextProps<Attrs>, TextEmits, "update:modelValue", SlotsType<TextSlots<Attrs>>>((props, { attrs, emit, slots }) => {
    const model = useNativeModel(() => props.modelValue, () => props.defaultValue ?? "", value => emit("update:modelValue", value))
    function updateValue(value: TextValue) { model.value = value }
    const hasAddons = () => addonPositions.some(position => slots[position] || props[position] != null)
    const instance = getCurrentInstance()!
    let decorated = false
    function editor(): HTMLInputElement | HTMLTextAreaElement | null {
      const root = instance.subTree.el
      const el = decorated ? root?.querySelector?.('[data-slot="input-group-control"]') : root
      return el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement ? el : null
    }
    // A conditional addon can change the root while the user is typing.
    let selection: Pick<HTMLInputElement, "selectionStart" | "selectionEnd" | "selectionDirection"> | undefined
    onBeforeUpdate(() => {
      if (hasAddons() === decorated) return
      const el = editor()
      if (el && el === el.ownerDocument.activeElement) {
        selection = { selectionStart: el.selectionStart, selectionEnd: el.selectionEnd, selectionDirection: el.selectionDirection }
      }
    })
    onUpdated(() => {
      if (!selection) return
      const el = editor()
      if (el && el.ownerDocument.activeElement === el.ownerDocument.body) {
        el.focus({ preventScroll: true })
        if (selection.selectionStart !== null && selection.selectionEnd !== null && el.selectionStart !== null)
          el.setSelectionRange(selection.selectionStart, selection.selectionEnd, selection.selectionDirection ?? undefined)
      }
      selection = undefined
    })

    return () => {
      decorated = hasAddons()
      const { style, ...nativeAttrs } = attrs
      const value = model.value
      const scope = { value, updateValue }
      const controlClass = decorated ? cn(innerClass, tag === "textarea" && "sv:resize-none") : props.class
      const bindings = {
        ...nativeAttrs,
        "data-slot": decorated ? "input-group-control" : nativeAttrs["data-slot"] ?? tag,
        class: controlClass,
        style: decorated ? undefined : style,
      }
      const control = slots.control
        ? slots.control({ ...scope, controlProps: { ...bindings, modelValue: value, "onUpdate:modelValue": updateValue } as ControlBindings<Attrs> })
        : withDirectives(h(tag, {
            ...bindings, "data-sv-ui": "", "data-sv-part": tag,
            "data-sv-class": normalizeClass(controlClass) || undefined,
            class: cn(baseClass, nativeClass[tag], tag === "textarea" && attrs.rows == null && "sv:field-sizing-content", controlClass),
            "onUpdate:modelValue": updateValue,
          }), [[vModelText, value]])

      if (!decorated) return Array.isArray(control) && control.length === 1 ? control[0] : control
      return renderTextControlFrame(control, { class: props.class, style }, tag, position => {
        const slot = slots[position]
        const content = props[position]
        return slot ? slot(scope) : content == null ? undefined : [h(DisplayContent, { value: content })]
      })
    }
  }, {
    name: tag === "input" ? "SInput" : "STextarea", inheritAttrs: false,
    props: editorProps as ComponentObjectPropsOptions<TextProps<Attrs>>,
    emits: ["update:modelValue"],
  })
}
