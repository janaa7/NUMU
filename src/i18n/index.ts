import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en/common.json'
import ar from './locales/ar/common.json'
import enSetup from './locales/en/onboarding.json'
import arSetup from './locales/ar/onboarding.json'
import enAssessment from './locales/en/assessment.json'
import arAssessment from './locales/ar/assessment.json'
import enDashboard from './locales/en/dashboard.json'
import arDashboard from './locales/ar/dashboard.json'
import enSettings from './locales/en/settings.json'
import arSettings from './locales/ar/settings.json'

const key = 'numu.language'
function initialLanguage() {
  try {
    const saved = localStorage.getItem(key)
    if (saved === 'ar' || saved === 'en') return saved
  } catch {
    /* Storage may be unavailable in private browsing. */
  }
  return navigator.language.split('-')[0] === 'ar' ? 'ar' : 'en'
}

i18n.on('languageChanged', (language) => {
  const root = document.documentElement
  root.lang = language
  root.dir = i18n.dir(language)
})

export const ready = i18n.use(initReactI18next).init({
  lng: initialLanguage(),
  supportedLngs: ['ar', 'en'],
  fallbackLng: 'en',
  resources: {
    en: {
      common: en,
      onboarding: enSetup,
      assessment: enAssessment,
      dashboard: enDashboard,
      settings: enSettings,
    },
    ar: {
      common: ar,
      onboarding: arSetup,
      assessment: arAssessment,
      dashboard: arDashboard,
      settings: arSettings,
    },
  },
  defaultNS: 'common',
  interpolation: { escapeValue: false },
})

export async function selectLanguage(language: 'en' | 'ar') {
  await i18n.changeLanguage(language)
  try {
    localStorage.setItem(key, language)
  } catch {
    /* Keep the in-memory choice. */
  }
}
