import { useAppContext } from '../context/AppContext'
import { translations, TranslationKey } from '../utils/translations'

export function useTranslation() {
  const { language } = useAppContext()
  
  const t = (key: TranslationKey, params?: Record<string, string>): string => {
    let text = translations[language][key] || translations['en'][key] || key
    
    // Replace parameters in text (e.g., {name} with actual name)
    if (params) {
      Object.entries(params).forEach(([param, value]) => {
        text = text.replace(`{${param}}`, value)
      })
    }
    
    return text
  }
  
  const isRTL = language === 'ar'
  
  return { t, isRTL, language }
}