import { toNumber } from '@varlet/shared'
import { mount } from '@vue/test-utils'
import { afterEach, expect, test, vi } from 'vite-plus/test'
import { h } from 'vue'
import DatePicker from '..'
import Locale from '../../locale'
import LocaleProvider from '../../locale-provider'
import { mockScrollIntoView } from '../../utils/test'

mockScrollIntoView()

let wrapper
const title = () => wrapper.find('.var-date-picker__title-date').text()

const fullNameMessage = {
  ...Locale.enUS,
  datePickerFormatTitle: ({ weekName, monthName, day }) => `${weekName}, ${monthName} ${toNumber(day)}`,
}

const customLocale = 'date-picker-test'
const addLocale = (message) => {
  Locale.add(customLocale, message)
  Locale.use(customLocale)
}

afterEach(() => {
  wrapper?.unmount()
  Locale.use('zh-CN')
  delete Locale.messages.value[customLocale]
})

test.each([
  ['zh-CN', Locale.zhCN, '04-08 星期四'],
  ['en-US', Locale.enUS, 'Thu, Apr 8'],
  ['zh-TW', Locale.zhTW, '星期四, 四月 8'],
  ['zh-HK', Locale.zhHK, '星期四, 四月 8'],
  ['fa-IR', Locale.faIR, 'پنج, آور 8'],
  ['ja-JP', Locale.jaJP, '木曜日, 4月 8'],
])('preserves the existing %s title without a formatter', (lang, message, expected) => {
  if (lang !== 'zh-CN') {
    addLocale({ ...message })
  }
  wrapper = mount(DatePicker, { props: { modelValue: '2021-04-08' } })
  expect(title()).toBe(expected)
})

test('formats the title through the global locale and reacts to date changes', async () => {
  const datePickerFormatTitle = vi.fn(({ year, month, day }) => `${year}/${month}/${day}`)
  addLocale({ ...Locale.enUS, datePickerFormatTitle })
  wrapper = mount(DatePicker, { props: { modelValue: '2021-04-08' } })

  expect(title()).toBe('2021/04/08')
  expect(datePickerFormatTitle).toHaveBeenLastCalledWith({
    year: '2021',
    month: '04',
    day: '08',
    week: '4',
    monthName: 'April',
    weekName: 'Thursday',
  })

  await wrapper.setProps({ modelValue: '2021-05-09' })
  expect(title()).toBe('2021/05/09')
  Locale.merge(customLocale, { datePickerFormatTitle: () => 'merged title' })
  await wrapper.vm.$nextTick()
  expect(title()).toBe('merged title')
  Locale.use('zh-CN')
  await wrapper.vm.$nextTick()
  expect(title()).toBe('05-09 星期日')
})

test('keeps complete weekday and month names through the global locale', () => {
  addLocale({ ...fullNameMessage })
  wrapper = mount(DatePicker, { props: { modelValue: '2026-09-05' } })
  expect(title()).toBe('Saturday, September 5')
})

test('uses the provider formatter and reacts to locale and message changes', async () => {
  const globalFormatter = vi.fn(() => 'global title')
  addLocale({ ...Locale.enUS, datePickerFormatTitle: globalFormatter })
  const datePickerFormatTitle = vi.fn(({ monthName, weekName }) => `${monthName} / ${weekName}`)
  wrapper = mount(LocaleProvider, {
    props: {
      locale: 'full-name',
      messages: {
        'full-name': fullNameMessage,
        'en-US': Locale.enUS,
        'zh-CN': Locale.zhCN,
        custom: { ...Locale.enUS, datePickerFormatTitle },
      },
    },
    slots: { default: () => h(DatePicker, { modelValue: '2026-09-05' }) },
  })

  expect(title()).toBe('Saturday, September 5')
  await wrapper.setProps({ locale: 'en-US' })
  expect(title()).toBe('Sat, Sep 5')
  await wrapper.setProps({ locale: 'zh-CN' })
  expect(title()).toBe('09-05 星期六')
  await wrapper.setProps({ locale: 'custom' })
  expect(title()).toBe('September / Saturday')
  expect(datePickerFormatTitle).toHaveBeenLastCalledWith({
    year: '2026',
    month: '09',
    day: '05',
    week: '6',
    monthName: 'September',
    weekName: 'Saturday',
  })
  await wrapper.setProps({
    messages: { custom: { ...Locale.enUS, datePickerFormatTitle: () => 'updated title' } },
  })
  expect(title()).toBe('updated title')
  expect(globalFormatter).not.toHaveBeenCalled()
})

test('preserves an intentionally empty formatted title', () => {
  addLocale({ ...Locale.enUS, datePickerFormatTitle: () => '' })
  wrapper = mount(DatePicker, { props: { modelValue: '2021-04-08' } })
  expect(title()).toBe('')
})

test.each([
  [{}, ''],
  [{ multiple: true, modelValue: ['2021-04-08', '2021-04-09'] }, '2 selected'],
  [{ range: true, modelValue: ['2021-04-08', '2021-04-09'] }, '2021-04-08 ~ 2021-04-09'],
])('does not call the formatter for an empty, multiple or range selection: %j', (props, expected) => {
  const datePickerFormatTitle = vi.fn(() => 'custom title')
  addLocale({ ...Locale.enUS, datePickerFormatTitle })
  wrapper = mount(DatePicker, { props })
  expect(title()).toBe(expected)
  expect(datePickerFormatTitle).not.toHaveBeenCalled()
})

test('formats the Arabic title with full weekday and month names through the global locale', async () => {
  addLocale({ ...Locale.arEG })
  wrapper = mount(DatePicker, { props: { modelValue: '2026-09-05' } })
  expect(title()).toBe('السبت, سبتمبر 5')

  Locale.use('zh-CN')
  await wrapper.vm.$nextTick()
  expect(title()).toBe('09-05 星期六')
  Locale.use(customLocale)
  await wrapper.vm.$nextTick()
  expect(title()).toBe('السبت, سبتمبر 5')
})

test('formats the Arabic title with full names through LocaleProvider', async () => {
  wrapper = mount(LocaleProvider, {
    props: {
      locale: 'ar-EG',
      messages: {
        'ar-EG': Locale.arEG,
        'en-US': Locale.enUS,
      },
    },
    slots: { default: () => h(DatePicker, { modelValue: '2026-09-05' }) },
  })

  expect(title()).toBe('السبت, سبتمبر 5')
  await wrapper.setProps({ locale: 'en-US' })
  expect(title()).toBe('Sat, Sep 5')
  await wrapper.setProps({ locale: 'ar-EG' })
  expect(title()).toBe('السبت, سبتمبر 5')
})
