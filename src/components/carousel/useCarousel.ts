import type { UnwrapRefCarouselApi as CarouselApi, CarouselEmits, CarouselProps } from "./interface.js"
import { createInjectionState } from "@vueuse/core"
import emblaCarouselVue from "embla-carousel-vue"
import { computed, nextTick, ref, unref, watch } from "vue"

const [useProvideCarousel, useInjectCarousel] = createInjectionState(
  (props: CarouselProps, emits: CarouselEmits) => {
    const orientation = computed(() => props.orientation ?? "horizontal")
    const initial = props.index ?? props.defaultIndex
    const [emblaNode, emblaApi] = emblaCarouselVue(computed(() => ({
      ...unref(props.opts),
      startIndex: initial ?? unref(props.opts)?.startIndex ?? 0,
      axis: orientation.value === "horizontal" ? "x" : "y",
    })), props.plugins)

    function scrollPrev() {
      emblaApi.value?.scrollPrev()
    }
    function scrollNext() {
      emblaApi.value?.scrollNext()
    }

    const canScrollNext = ref(false)
    const canScrollPrev = ref(false)

    const localIndex = ref(initial ?? unref(props.opts)?.startIndex ?? 0)
    const index = computed(() => props.index ?? localIndex.value)
    let applying = false
    function refresh(api: CarouselApi) {
      canScrollNext.value = api?.canScrollNext() || false
      canScrollPrev.value = api?.canScrollPrev() || false
      localIndex.value = api?.selectedScrollSnap() ?? 0
    }
    function syncIndex() {
      const api = emblaApi.value
      if (!api || props.index === undefined) return
      const target = Math.max(0, Math.min(props.index, api.scrollSnapList().length - 1))
      if (target === api.selectedScrollSnap()) return
      applying = true
      try { api.scrollTo(target, true) } finally { applying = false }
    }
    function selected(api: NonNullable<CarouselApi>) {
      refresh(api)
      if (applying || api.selectedScrollSnap() === props.index) return
      emits("update:index", api.selectedScrollSnap())
      if (props.index !== undefined) nextTick(syncIndex)
    }
    watch(() => props.index, syncIndex, { flush: "post" })
    watch(emblaApi, (api, _, cleanup) => {
      if (!api) return
      const reinit = () => { syncIndex(); refresh(api) }
      reinit()
      api.on("reInit", reinit).on("select", selected)
      cleanup(() => { api.off("reInit", reinit).off("select", selected) })
      emits("init-api", api)
    })

    return { carouselRef: emblaNode, carouselApi: emblaApi, canScrollPrev, canScrollNext, scrollPrev, scrollNext, orientation, index }
  },
)

function useCarousel() {
  const carouselState = useInjectCarousel()

  if (!carouselState)
    throw new Error("useCarousel must be used within a <Carousel />")

  return carouselState
}

export { useCarousel, useProvideCarousel }
