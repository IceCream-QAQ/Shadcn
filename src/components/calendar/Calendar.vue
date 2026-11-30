<script lang="ts" setup>
import type { CalendarRootEmits, CalendarRootProps, DateValue } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { LayoutTypes } from "./index.js"
import { getLocalTimeZone, today } from "@internationalized/date"
import { createReusableTemplate, reactiveOmit } from "@vueuse/core"
import { useControllableState } from "../../lib/controllable.js"
import { cn } from "../../lib/cn.js"
import { CalendarRoot, useDateFormatter, useForwardPropsEmits, useLocale } from "reka-ui"
import { createYear, createYearRange, toDate } from "reka-ui/date"
import { computed, toRaw, toRef, watch } from "vue"
import { NativeSelect } from "../native-select/index.js"
import CalendarCell from "./CalendarCell.vue"
import CalendarCellTrigger from "./CalendarCellTrigger.vue"
import CalendarGrid from "./CalendarGrid.vue"
import CalendarGridBody from "./CalendarGridBody.vue"
import CalendarGridHead from "./CalendarGridHead.vue"
import CalendarGridRow from "./CalendarGridRow.vue"
import CalendarHeadCell from "./CalendarHeadCell.vue"
import CalendarHeader from "./CalendarHeader.vue"
import CalendarHeading from "./CalendarHeading.vue"
import CalendarNextButton from "./CalendarNextButton.vue"
import CalendarPrevButton from "./CalendarPrevButton.vue"

defineOptions({ name: "SCalendar" })

const props = withDefaults(defineProps<CalendarRootProps & { class?: HTMLAttributes["class"], layout?: LayoutTypes, yearRange?: DateValue[] }>(), {
  modelValue: undefined,
  layout: undefined,
})
const emits = defineEmits<CalendarRootEmits>()

const delegatedProps = reactiveOmit(props, "class", "layout", "placeholder", "yearRange")
const placeholder = useControllableState<DateValue>(() => props.placeholder, () => props.defaultPlaceholder ?? today(getLocalTimeZone()), value => emits("update:placeholder", value))
function setPlaceholder(value: DateValue) { placeholder.value = value }

const locale = useLocale(toRef(() => props.locale))
const formatter = useDateFormatter(locale.value)
watch(locale, value => formatter.setLocale(value))

const yearRange = computed(() => {
  return props.yearRange ?? createYearRange({
    start: props?.minValue ?? (toRaw(props.placeholder) ?? props.defaultPlaceholder ?? today(getLocalTimeZone()))
      .cycle("year", -100),

    end: props?.maxValue ?? (toRaw(props.placeholder) ?? props.defaultPlaceholder ?? today(getLocalTimeZone()))
      .cycle("year", 10),
  })
})

const [DefineMonthTemplate, ReuseMonthTemplate] = createReusableTemplate<{ date: DateValue }>()
const [DefineYearTemplate, ReuseYearTemplate] = createReusableTemplate<{ date: DateValue }>()

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DefineMonthTemplate v-slot="{ date }">
    <div data-sv-ui class="sv:**:data-[slot=native-select-icon]:right-1">
      <div data-sv-ui class="sv:relative">
        <div data-sv-ui class="sv:absolute sv:inset-0 sv:flex sv:h-full sv:items-center sv:text-sm sv:pl-2 sv:pointer-events-none">
          {{ formatter.custom(toDate(date), { month: 'short', calendar: date.calendar.identifier }) }}
        </div>
        <NativeSelect
          data-sv-ui
          class="sv:text-xs sv:h-8 sv:pr-6 sv:pl-2 sv:text-transparent sv:relative"
          :model-value="date.month"
          @change="(e: Event) => {
            placeholder = placeholder.set({
              month: Number((e?.target as any)?.value),
            })
          }"
        >
          <option v-for="(month) in createYear({ dateObj: date })" :key="month.toString()" :value="month.month" :selected="date.month === month.month">
            {{ formatter.custom(toDate(month), { month: 'short', calendar: month.calendar.identifier }) }}
          </option>
        </NativeSelect>
      </div>
    </div>
  </DefineMonthTemplate>

  <DefineYearTemplate v-slot="{ date }">
    <div data-sv-ui class="sv:**:data-[slot=native-select-icon]:right-1">
      <div data-sv-ui class="sv:relative">
        <div data-sv-ui class="sv:absolute sv:inset-0 sv:flex sv:h-full sv:items-center sv:text-sm sv:pl-2 sv:pointer-events-none">
          {{ formatter.custom(toDate(date), { year: 'numeric', calendar: date.calendar.identifier }) }}
        </div>
        <NativeSelect
          data-sv-ui
          class="sv:text-xs sv:h-8 sv:pr-6 sv:pl-2 sv:text-transparent sv:relative"
          :model-value="date.year"
          @change="(e: Event) => {
            placeholder = placeholder.set({
              year: Number((e?.target as any)?.value),
            })
          }"
        >
          <option v-for="(year) in yearRange" :key="year.toString()" :value="year.year" :selected="date.year === year.year">
            {{ formatter.custom(toDate(year), { year: 'numeric', calendar: year.calendar.identifier }) }}
          </option>
        </NativeSelect>
      </div>
    </div>
  </DefineYearTemplate>

  <CalendarRoot
    data-sv-ui
    v-slot="{ grid, weekDays, date }"
    v-bind="{ ...forwarded, placeholder, 'onUpdate:placeholder': setPlaceholder }"
    data-slot="calendar"
    :class="cn('sv:p-3', props.class)"
  >
    <CalendarHeader data-sv-ui class="sv:pt-0">
      <slot name="calendar-heading" :date="date" :month="ReuseMonthTemplate" :year="ReuseYearTemplate">
        <template v-if="layout === 'month-and-year'">
          <div data-sv-ui class="sv:flex sv:items-center sv:justify-center sv:gap-1">
            <ReuseMonthTemplate :date="date" />
            <ReuseYearTemplate :date="date" />
          </div>
        </template>
        <template v-else-if="layout === 'month-only'">
          <div data-sv-ui class="sv:flex sv:items-center sv:justify-center sv:gap-1">
            <ReuseMonthTemplate :date="date" />
            {{ formatter.custom(toDate(date), { year: 'numeric', calendar: date.calendar.identifier }) }}
          </div>
        </template>
        <template v-else-if="layout === 'year-only'">
          <div data-sv-ui class="sv:flex sv:items-center sv:justify-center sv:gap-1">
            {{ formatter.custom(toDate(date), { month: 'short', calendar: date.calendar.identifier }) }}
            <ReuseYearTemplate :date="date" />
          </div>
        </template>
        <template v-else>
          <CalendarHeading />
        </template>
      </slot>

      <nav data-sv-ui class="sv:pointer-events-none sv:flex sv:items-center sv:gap-1 sv:absolute sv:top-0 sv:inset-x-0 sv:justify-between">
        <CalendarPrevButton>
          <template v-if="$slots['calendar-prev-icon']" #default><slot name="calendar-prev-icon" /></template>
        </CalendarPrevButton>
        <CalendarNextButton>
          <template v-if="$slots['calendar-next-icon']" #default><slot name="calendar-next-icon" /></template>
        </CalendarNextButton>
      </nav>
    </CalendarHeader>

    <div data-sv-ui class="sv:flex sv:flex-col sv:gap-y-4 sv:mt-4 sv:sm:flex-row sv:sm:gap-x-4 sv:sm:gap-y-0">
      <CalendarGrid v-for="month in grid" :key="month.value.toString()">
        <CalendarGridHead>
          <CalendarGridRow>
            <CalendarHeadCell
              v-for="day in weekDays" :key="day"
            >
              {{ day }}
            </CalendarHeadCell>
          </CalendarGridRow>
        </CalendarGridHead>
        <CalendarGridBody>
          <CalendarGridRow data-sv-ui v-for="(weekDates, index) in month.rows" :key="`weekDate-${index}`" class="sv:mt-2 sv:w-full">
            <CalendarCell
              v-for="weekDate in weekDates"
              :key="weekDate.toString()"
              :date="weekDate"
            >
              <CalendarCellTrigger
                :day="weekDate"
                v-slot="dayScope"
                :month="month.value"
              >
                <slot name="day" :day="weekDate" :month="month.value" v-bind="dayScope">{{ dayScope.dayValue }}</slot>
              </CalendarCellTrigger>
            </CalendarCell>
          </CalendarGridRow>
        </CalendarGridBody>
      </CalendarGrid>
    </div>
  </CalendarRoot>
</template>
