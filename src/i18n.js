import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ptBR from './locales/pt-BR.json'
import es from './locales/es.json'

export const languages = {
    'pt-BR': 'Português',
    en: 'English',
    es: 'Español',
}

const storageKey = 'portfolio-language'
let savedLanguage
try {
    savedLanguage = localStorage.getItem(storageKey)
} catch {
    // The page can still switch languages if browser storage is unavailable.
}

i18n.on('languageChanged', (language) => {
    document.documentElement.lang = language
    try {
        localStorage.setItem(storageKey, language)
    } catch {
        // Keep the new language for this visit.
    }
})

i18n.use(initReactI18next).init({
    resources: {
        'pt-BR': { translation: ptBR },
        en: { translation: en },
        es: { translation: es },
    },
    supportedLngs: Object.keys(languages),
    lng: Object.hasOwn(languages, savedLanguage) ? savedLanguage : 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
})
