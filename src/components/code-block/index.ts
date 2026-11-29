import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SCodeBlock, default as CodeBlock } from "./CodeBlock.vue"
export { default as SCodeBlockActions, default as CodeBlockActions } from "./CodeBlockActions.vue"
export { default as SCodeBlockContent, default as CodeBlockContent } from "./CodeBlockContent.vue"
export { default as SCodeBlockCopyButton, default as CodeBlockCopyButton } from "./CodeBlockCopyButton.vue"
export { default as SCodeBlockFooter, default as CodeBlockFooter } from "./CodeBlockFooter.vue"
export { default as SCodeBlockHeader, default as CodeBlockHeader } from "./CodeBlockHeader.vue"
export { default as SCodeBlockLine, default as CodeBlockLine } from "./CodeBlockLine.vue"
export { default as SCodeBlockTitle, default as CodeBlockTitle } from "./CodeBlockTitle.vue"
export { default as SCodeBlockToken, default as CodeBlockToken } from "./CodeBlockToken.vue"
export { highlightCode, loadHighlighter } from "./highlighter.js"
export type { HighlightedToken } from "./highlighter.js"
export { useHighlightedCode } from "./useHighlightedCode.js"

export const codeBlockVariants = cva(
  "sv:rounded-lg sv:text-sm sv:data-[size=sm]:text-xs sv:has-[>[data-slot=code-block-content]:focus-visible]:ring-3 sv:has-[>[data-slot=code-block-content]:focus-visible]:ring-ring/50 sv:group/code-block sv:relative sv:flex sv:w-full sv:min-w-0 sv:flex-col sv:overflow-hidden",
  {
    variants: {
      variant: {
        default: "sv:border sv:border-input sv:text-foreground sv:dark:bg-input/30 sv:has-[>[data-slot=code-block-content]:focus-visible]:border-ring",
        destructive: "sv:border sv:border-destructive/30 sv:text-destructive sv:dark:border-destructive/40",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type CodeBlockVariants = VariantProps<typeof codeBlockVariants>

export const codeBlockLineVariants = cva(
  "sv:-mx-3 sv:px-3 sv:in-data-numbered:gap-x-3 sv:before:min-w-6 sv:before:text-end sv:before:text-muted-foreground sv:after:start-1 sv:after:text-muted-foreground sv:group-data-[size=sm]/code-block:-mx-2.5 sv:group-data-[size=sm]/code-block:px-2.5 sv:relative sv:block sv:min-h-lh sv:after:absolute sv:after:top-0 sv:after:select-none sv:in-data-numbered:col-span-2 sv:in-data-numbered:grid sv:in-data-numbered:grid-cols-subgrid sv:in-data-numbered:[counter-increment:sv-line] sv:in-data-numbered:before:content-[counter(sv-line)] sv:in-data-numbered:before:select-none sv:in-data-numbered:supports-[content:counter(sv-line)_/_'']:before:content-[counter(sv-line)_/_'']",
  {
    variants: {
      variant: {
        default: "",
        added: "sv:bg-muted sv:after:content-['+']",
        removed: "sv:bg-destructive/10 sv:after:text-destructive sv:after:content-['−']",
        highlighted: "sv:bg-muted",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type CodeBlockLineVariants = VariantProps<typeof codeBlockLineVariants>
