import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, UserCheck, Users } from 'lucide-react'
import { Preferences, LookingForGender } from '../../types/Registration'
import { useTranslation } from '../../hooks/useTranslation'

interface PreferencesStepProps {
  data: Partial<Preferences>
  onUpdate: (data: Partial<Preferences>) => void
  errors: string[]
}

const PreferencesStep: React.FC<PreferencesStepProps> = ({ data, onUpdate, errors }) => {
  const { t, isRTL } = useTranslation()
  const [formData, setFormData] = useState<Partial<Preferences>>({
    lookingForGender: data.lookingForGender,
    lookingForAgeRange: data.lookingForAgeRange || { min: 18, max: 35 }
  })

  useEffect(() => {
    onUpdate(formData)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData])

  const handleGenderChange = (gender: LookingForGender) => {
    setFormData(prev => ({ ...prev, lookingForGender: gender }))
  }

  const handleAgeRangeChange = (type: 'min' | 'max', value: number) => {
    setFormData(prev => ({
      ...prev,
      lookingForAgeRange: {
        ...prev.lookingForAgeRange!,
        [type]: value
      }
    }))
  }

  const lookingForOptions = [
    { id: 'man', label: t('men'), icon: User },
    { id: 'woman', label: t('women'), icon: UserCheck },
    { id: 'both', label: t('everyone'), icon: Users }
  ] as const

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {t('whoAreYouLookingFor')}
        </h2>
        <p className="text-gray-600">
          {t('preferencesDescription')}
        </p>
      </div>

      {/* Looking For Gender */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          {t('interestedIn')} <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 gap-3">
          {lookingForOptions.map((option) => {
            const Icon = option.icon
            return (
              <motion.button
                key={option.id}
                onClick={() => handleGenderChange(option.id)}
                className={`
                  w-full p-4 border-2 rounded-xl flex items-center space-x-3 transition-all
                  ${formData.lookingForGender === option.id
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }
                  ${isRTL ? 'space-x-reverse' : ''}
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{option.label}</span>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Age Range */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700">
          {t('ageRange')} <span className="text-red-500">*</span>
        </label>

        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-600">{t('from')}</span>
            <span className="text-sm font-medium text-gray-600">{t('to')}</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <input
                type="range"
                min="18"
                max="100"
                value={formData.lookingForAgeRange?.min || 18}
                onChange={(e) => handleAgeRangeChange('min', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="text-center mt-2">
                <span className="text-lg font-semibold text-primary-600">
                  {formData.lookingForAgeRange?.min || 18}
                </span>
              </div>
            </div>

            <div className="w-8 h-px bg-gray-300"></div>

            <div className="flex-1">
              <input
                type="range"
                min="18"
                max="100"
                value={formData.lookingForAgeRange?.max || 35}
                onChange={(e) => handleAgeRangeChange('max', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="text-center mt-2">
                <span className="text-lg font-semibold text-primary-600">
                  {formData.lookingForAgeRange?.max || 35}
                </span>
              </div>
            </div>
          </div>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              {t('showingAges', {
                min: String(formData.lookingForAgeRange?.min || 18),
                max: String(formData.lookingForAgeRange?.max || 35)
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Error Messages */}
      {errors.length > 0 && (
        <motion.div
          className="bg-red-50 border border-red-200 rounded-lg p-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {errors.map((error, index) => (
            <p key={index} className="text-red-600 text-sm">{error}</p>
          ))}
        </motion.div>
      )}
    </motion.div>
  )
}

export default PreferencesStep