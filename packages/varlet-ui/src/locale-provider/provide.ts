import { keyInProvides } from '@varlet/use'
import { inject, provide } from 'vue'
import type { Message } from '../locale'

export interface LocaleProvider {
  t: <K extends keyof Message>(id: K) => Message[K] | undefined
}

export const LOCALE_PROVIDER_KEY = Symbol('LOCALE_PROVIDER_KEY')

export function provideLocaleProvider(localeProvider: LocaleProvider) {
  provide(LOCALE_PROVIDER_KEY, localeProvider)
}

export function injectLocaleProvider() {
  if (!keyInProvides(LOCALE_PROVIDER_KEY)) {
    return { t: null }
  }

  return inject<LocaleProvider>(LOCALE_PROVIDER_KEY)!
}
