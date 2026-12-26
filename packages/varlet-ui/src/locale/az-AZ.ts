import { toNumber } from '@varlet/shared'
import { Message } from './index'

export default {
  // Dialog
  dialogTitle: 'Bildiriş',
  dialogConfirmButtonText: 'Təsdiq et',
  dialogCancelButtonText: 'Ləğv et',
  // ActionSheet
  actionSheetTitle: 'Birini seçin',
  // List
  listLoadingText: 'Yüklənir',
  listFinishedText: 'Daha yoxdur',
  listErrorText: 'Yüklənmədi',
  // Picker
  pickerTitle: 'Seçin',
  pickerConfirmButtonText: 'Təsdiq et',
  pickerCancelButtonText: 'Ləğv et',
  // date-picker
  datePickerMonthDict: {
    '01': {
      name: 'Yanvar',
      abbr: 'YAN',
    },
    '02': {
      name: 'Fevral',
      abbr: 'FEV',
    },
    '03': {
      name: 'Mart',
      abbr: 'MAR',
    },
    '04': {
      name: 'Aprel',
      abbr: 'APR',
    },
    '05': {
      name: 'May',
      abbr: 'MAY',
    },
    '06': {
      name: 'İyun',
      abbr: 'İYN',
    },
    '07': {
      name: 'İyul',
      abbr: 'İYL',
    },
    '08': {
      name: 'Avqust',
      abbr: 'AVQ',
    },
    '09': {
      name: 'Sentyabr',
      abbr: 'SEN',
    },
    '10': {
      name: 'Oktyabr',
      abbr: 'OKT',
    },
    '11': {
      name: 'Noyabr',
      abbr: 'NOY',
    },
    '12': {
      name: 'Dekabr',
      abbr: 'DEK',
    },
  },
  datePickerWeekDict: {
    '0': {
      name: 'Bazar',
      abbr: 'B',
    },
    '1': {
      name: 'Bazar ertəsi',
      abbr: 'BE',
    },
    '2': {
      name: 'Çərşənbə axşamı',
      abbr: 'ÇA',
    },
    '3': {
      name: 'Çərşənbə',
      abbr: 'Ç',
    },
    '4': {
      name: 'Cümə axşamı',
      abbr: 'CA',
    },
    '5': {
      name: 'Cümə',
      abbr: 'C',
    },
    '6': {
      name: 'Şənbə',
      abbr: 'Ş',
    },
  },
  datePickerSelected: ' seçildi',
  datePickerHint: 'TARİX SEÇİN',
  datePickerYearHint: 'İL SEÇİN',
  datePickerMonthHint: 'AY SEÇİN',
  datePickerFormatTitle: ({ weekName, monthName, day }) => `${toNumber(day)} ${monthName}, ${weekName}`,
  // pagination
  paginationItem: '',
  paginationPage: 'səhifə',
  paginationJump: 'Səhifəyə keç',
  // time-picker
  timePickerHint: 'VAXT SEÇİN',
  // select
  selectEmptyText: 'Məlumat yoxdur',
  // data-table
  dataTableEmptyText: 'Məlumat yoxdur',
} satisfies Message
