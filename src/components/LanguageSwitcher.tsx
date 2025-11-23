import React from 'react'
import { Languages } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import { useTranslation } from '../hooks/useTranslation'

const LanguageSwitcher: React.FC = () => {
  const { toggleLanguage } = useAppContext()
  const { t, language } = useTranslation()

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center space-x-1 p-2 rounded-full hover:bg-gray-100 transition-colors language-switcher"
      title={t('switchLanguage')}
    >
      <Languages className="w-5 h-5 text-gray-600" />
      <span className="text-xs font-medium text-gray-600">
        {language === 'ar' ? 'EN' : 'ط¹ط±'}
      </span>
    </button>
  )
}

export default LanguageSwitcher