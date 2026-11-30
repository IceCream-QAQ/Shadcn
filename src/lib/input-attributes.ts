import type { InputHTMLAttributes } from "vue"

const inputAttrs = new Set([
  "id", "name", "type", "placeholder", "autocomplete", "inputmode", "maxlength", "minlength", "pattern",
  "rows", "cols", "wrap", "form", "disabled", "readonly", "required", "aria-label", "aria-labelledby", "aria-describedby", "aria-invalid",
  "aria-errormessage", "aria-required", "onFocus", "onBlur", "onInput", "onChange",
])

/** In the generated layout, labels and native input attributes belong to the editable element. */
export function inputAttributes(attrs: Record<string, unknown>, target: "group"): Record<string, unknown>
export function inputAttributes(attrs: Record<string, unknown>, target: "control", inputProps?: InputHTMLAttributes): InputHTMLAttributes
export function inputAttributes(attrs: Record<string, unknown>, target: "control" | "group", inputProps?: InputHTMLAttributes) {
  const result = Object.fromEntries(Object.entries(attrs).filter(([name]) => inputAttrs.has(name) === (target === "control")))
  if (!inputProps) return result
  const merged = { ...result, ...inputProps }
  const description = result["aria-describedby"]
  if (typeof description === "string" && inputProps["aria-describedby"])
    merged["aria-describedby"] = [...new Set((description + " " + inputProps["aria-describedby"]).trim().split(/\s+/))].join(" ")
  if (result["aria-invalid"] === true) merged["aria-invalid"] = true
  return merged
}
