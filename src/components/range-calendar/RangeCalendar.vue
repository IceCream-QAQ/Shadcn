<script lang="ts" setup>
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { useLocaleRoot } from "../../locale/primitive.js"
import { useCalendarLocaleFocus } from "../calendar/locale-focus.js"
import type { RangeCalendarRootEmits, RangeCalendarRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { RangeCalendarRoot as RekaRangeCalendarRoot, useForwardPropsEmits } from "reka-ui"
import RangeCalendarCell from "./RangeCalendarCell.vue"
import RangeCalendarCellTrigger from "./RangeCalendarCellTrigger.vue"
import RangeCalendarGrid from "./RangeCalendarGrid.vue"
import RangeCalendarGridBody from "./RangeCalendarGridBody.vue"
import RangeCalendarGridHead from "./RangeCalendarGridHead.vue"
import RangeCalendarGridRow from "./RangeCalendarGridRow.vue"
import RangeCalendarHeadCell from "./RangeCalendarHeadCell.vue"
import RangeCalendarHeader from "./RangeCalendarHeader.vue"
import RangeCalendarHeading from "./RangeCalendarHeading.vue"
import RangeCalendarNextButton from "./RangeCalendarNextButton.vue"
import RangeCalendarPrevButton from "./RangeCalendarPrevButton.vue"

defineOptions({ name: "SRangeCalendar" })

const props = defineProps<Omit<RangeCalendarRootProps, "locale"> & { locale?: LocaleValue; class?: HTMLAttributes["class"] }>()
const { locale } = useComponentLocale(() => props.locale)
useCalendarLocaleFocus(locale)
const RangeCalendarRoot = useLocaleRoot(RekaRangeCalendarRoot)
const emits = defineEmits<RangeCalendarRootEmits>()

const delegatedProps = reactiveOmit(props, "locale", "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <RangeCalendarRoot
    data-sv-ui
    v-slot="{ grid, weekDays, date }"
    data-slot="range-calendar"
    :class="cn('sv:p-3', props.class)"
    v-bind="forwarded"
  >
    <RangeCalendarHeader>
      <RangeCalendarHeading v-slot="{ headingValue }">
        <slot name="calendar-heading" :date="date" :heading-value="headingValue">{{ headingValue }}</slot>
      </RangeCalendarHeading>

      <div data-sv-ui class="sv:flex sv:items-center sv:gap-1">
        <RangeCalendarPrevButton>
          <template v-if="$slots['calendar-prev-icon']" #default><slot name="calendar-prev-icon" /></template>
        </RangeCalendarPrevButton>
        <RangeCalendarNextButton>
          <template v-if="$slots['calendar-next-icon']" #default><slot name="calendar-next-icon" /></template>
        </RangeCalendarNextButton>
      </div>
    </RangeCalendarHeader>

    <div ref="grids" data-sv-ui class="sv:flex sv:flex-col sv:gap-y-4 sv:mt-4 sv:sm:flex-row sv:sm:gap-x-4 sv:sm:gap-y-0">
      <RangeCalendarGrid v-for="month in grid" :key="month.value.toString()">
        <RangeCalendarGridHead>
          <RangeCalendarGridRow>
            <RangeCalendarHeadCell
              v-for="day in weekDays" :key="day"
            >
              {{ day }}
            </RangeCalendarHeadCell>
          </RangeCalendarGridRow>
        </RangeCalendarGridHead>
        <RangeCalendarGridBody>
          <RangeCalendarGridRow data-sv-ui v-for="(weekDates, index) in month.rows" :key="`weekDate-${index}`" class="sv:mt-2 sv:w-full">
            <RangeCalendarCell
              v-for="weekDate in weekDates"
              :key="weekDate.toString()"
              :date="weekDate"
            >
              <RangeCalendarCellTrigger
                :day="weekDate"
                v-slot="dayScope"
                :month="month.value"
              >
                <slot name="day" :day="weekDate" :month="month.value" v-bind="dayScope">{{ dayScope.dayValue }}</slot>
              </RangeCalendarCellTrigger>
            </RangeCalendarCell>
          </RangeCalendarGridRow>
        </RangeCalendarGridBody>
      </RangeCalendarGrid>
    </div>
  </RangeCalendarRoot>
</template>
