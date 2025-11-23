import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, UserCheck, Users } from 'lucide-react'
import { BasicInfo, Gender } from '../../types/Registration'
import { useTranslation } from '../../hooks/useTranslation'

interface BasicInfoStepProps {
  data: Partial<BasicInfo>
  onUpdate: (data: Partial<BasicInfo>) => void
  errors: string[]
}

const BasicInfoStep: React.FC<BasicInfoStepProps> = ({ data, onUpdate, errors }) => {
  const { t, isRTL } = useTranslation()
  const [formData, setFormData] = useState<Partial<BasicInfo>>(data)

  useEffect(() => {
    onUpdate(formData)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData])

  const handleNameChange = (name: string) => {
    setFormData(prev => ({ ...prev, name }))
  }

  const handleAgeChange = (age: number) => {
    setFormData(prev => ({ ...prev, age }))
  }

  const handleGenderChange = (gender: Gender) => {
    setFormData(prev => ({ ...prev, gender }))
  }

  const genderOptions = [
    { id: 'man', label: t('man'), icon: User },
    { id: 'woman', label: t('woman'), icon: UserCheck },
    { id: 'non-binary', label: t('nonBinary'), icon: Users }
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
          {t('letsGetToKnowYou')}
        </h2>
        <p className="text-gray-600">
          {t('basicInfoDescription')}
        </p>
      </div>

      {/* Name Input */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {t('yourName')} <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.name || ''}
          onChange={(e) => handleNameChange(e.target.value)}
          placeholder={t('enterYourName')}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
          dir={isRTL ? 'rtl' : 'ltr'}
        />
      </div>

      {/* Age Input */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {t('yourAge')} <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          min="18"
          max="100"
          value={formData.age || ''}
          onChange={(e) => handleAgeChange(parseInt(e.target.value))}
          placeholder="25"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
        />
      </div>

      {/* Gender Selection */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          {t('yourGender')} <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 gap-3">
          {genderOptions.map((option) => {
            const Icon = option.icon
            return (
              <motion.button
                key={option.id}
                onClick={() => handleGenderChange(option.id)}
                className={`
                  w-full p-4 border-2 rounded-xl flex items-center space-x-3 transition-all
                  ${formData.gender === option.id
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

export default BasicInfoStep