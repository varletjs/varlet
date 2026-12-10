import { toNumber } from '@varlet/shared'
import { Message } from './index'

export default {
  // Dialog
  dialogTitle: 'تنبيه',
  dialogConfirmButtonText: 'تأكيد',
  dialogCancelButtonText: 'إلغاء',
  // ActionSheet
  actionSheetTitle: 'حدد أحد الخيارات',
  // List
  listLoadingText: 'جارٍ التحميل',
  listFinishedText: 'لا مزيد',
  listErrorText: 'تعذّر التحميل',
  // Picker
  pickerTitle: 'اختر',
  pickerConfirmButtonText: 'تأكيد',
  pickerCancelButtonText: 'إلغاء',
  // date-picker
  datePickerMonthDict: {
    '01': {
      name: 'يناير',
      abbr: 'يناير',
    },
    '02': {
      name: 'فبراير',
      abbr: 'فبراير',
    },
    '03': {
      name: 'مارس',
      abbr: 'مارس',
    },
    '04': {
      name: 'أبريل',
      abbr: 'أبريل',
    },
    '05': {
      name: 'مايو',
      abbr: 'مايو',
    },
    '06': {
      name: 'يونيو',
      abbr: 'يونيو',
    },
    '07': {
      name: 'يوليو',
      abbr: 'يوليو',
    },
    '08': {
      name: 'أغسطس',
      abbr: 'أغسطس',
    },
    '09': {
      name: 'سبتمبر',
      abbr: 'سبتمبر',
    },
    '10': {
      name: 'أكتوبر',
      abbr: 'أكتوبر',
    },
    '11': {
      name: 'نوفمبر',
      abbr: 'نوفمبر',
    },
    '12': {
      name: 'ديسمبر',
      abbr: 'ديسمبر',
    },
  },
  datePickerWeekDict: {
    '0': {
      name: 'الأحد',
      abbr: 'ح',
    },
    '1': {
      name: 'الاثنين',
      abbr: 'ن',
    },
    '2': {
      name: 'الثلاثاء',
      abbr: 'ث',
    },
    '3': {
      name: 'الأربعاء',
      abbr: 'ر',
    },
    '4': {
      name: 'الخميس',
      abbr: 'خ',
    },
    '5': {
      name: 'الجمعة',
      abbr: 'ج',
    },
    '6': {
      name: 'السبت',
      abbr: 'س',
    },
  },
  datePickerSelected: ' محدد',
  datePickerHint: 'حدد التاريخ',
  datePickerYearHint: 'حدد السنة',
  datePickerMonthHint: 'حدد الشهر',
  datePickerFormatTitle: ({ weekName, monthName, day }) => `${weekName}, ${monthName} ${toNumber(day)}`,
  // pagination
  paginationItem: '',
  paginationPage: 'صفحة',
  paginationJump: 'انتقال إلى',
  // time-picker
  timePickerHint: 'حدد الوقت',
  // select
  selectEmptyText: 'لا توجد بيانات',
  // data-table
  dataTableEmptyText: 'لا توجد بيانات',
} satisfies Message
