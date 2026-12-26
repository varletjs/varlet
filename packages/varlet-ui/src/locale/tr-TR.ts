import { toNumber } from '@varlet/shared'
import { Message } from './index'

export default {
  // Dialog
  dialogTitle: 'Bilgi',
  dialogConfirmButtonText: 'Onayla',
  dialogCancelButtonText: 'İptal',
  // ActionSheet
  actionSheetTitle: 'Birini seçin',
  // List
  listLoadingText: 'Yükleniyor',
  listFinishedText: 'Daha fazla yok',
  listErrorText: 'Yüklenemedi',
  // Picker
  pickerTitle: 'Seçin',
  pickerConfirmButtonText: 'Onayla',
  pickerCancelButtonText: 'İptal',
  // date-picker
  datePickerMonthDict: {
    '01': {
      name: 'Ocak',
      abbr: 'OCA',
    },
    '02': {
      name: 'Şubat',
      abbr: 'ŞUB',
    },
    '03': {
      name: 'Mart',
      abbr: 'MAR',
    },
    '04': {
      name: 'Nisan',
      abbr: 'NİS',
    },
    '05': {
      name: 'Mayıs',
      abbr: 'MAY',
    },
    '06': {
      name: 'Haziran',
      abbr: 'HAZ',
    },
    '07': {
      name: 'Temmuz',
      abbr: 'TEM',
    },
    '08': {
      name: 'Ağustos',
      abbr: 'AĞU',
    },
    '09': {
      name: 'Eylül',
      abbr: 'EYL',
    },
    '10': {
      name: 'Ekim',
      abbr: 'EKİ',
    },
    '11': {
      name: 'Kasım',
      abbr: 'KAS',
    },
    '12': {
      name: 'Aralık',
      abbr: 'ARA',
    },
  },
  datePickerWeekDict: {
    '0': {
      name: 'Pazar',
      abbr: 'Pz',
    },
    '1': {
      name: 'Pazartesi',
      abbr: 'Pt',
    },
    '2': {
      name: 'Salı',
      abbr: 'Sa',
    },
    '3': {
      name: 'Çarşamba',
      abbr: 'Ça',
    },
    '4': {
      name: 'Perşembe',
      abbr: 'Pe',
    },
    '5': {
      name: 'Cuma',
      abbr: 'Cu',
    },
    '6': {
      name: 'Cumartesi',
      abbr: 'Ct',
    },
  },
  datePickerSelected: ' seçildi',
  datePickerHint: 'TARİH SEÇİN',
  datePickerYearHint: 'YIL SEÇİN',
  datePickerMonthHint: 'AY SEÇİN',
  datePickerFormatTitle: ({ weekName, monthName, day }) => `${toNumber(day)} ${monthName} ${weekName}`,
  // pagination
  paginationItem: '',
  paginationPage: 'sayfa',
  paginationJump: 'Sayfaya git',
  // time-picker
  timePickerHint: 'SAAT SEÇİN',
  // select
  selectEmptyText: 'Veri yok',
  // data-table
  dataTableEmptyText: 'Veri yok',
} satisfies Message
