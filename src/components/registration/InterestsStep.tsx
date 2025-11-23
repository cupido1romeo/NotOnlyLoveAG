import React from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { INTERESTS_OPTIONS } from '../../types/Registration'
import { useTranslation } from '../../hooks/useTranslation'

interface InterestsStepProps {
    data: string[]
    onUpdate: (interests: string[]) => void
    errors: string[]
}

const InterestsStep: React.FC<InterestsStepProps> = ({ data = [], onUpdate, errors }) => {
    const { t, isRTL } = useTranslation()

    const toggleInterest = (interest: string) => {
        if (data.includes(interest)) {
            onUpdate(data.filter(i => i !== interest))
        } else {
            if (data.length < 10) {
                onUpdate([...data, interest])
            }
        }
    }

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
                    {t('interests')}
                </h2>
                <p className="text-gray-600">
                    {t('interestsDescription')}
                </p>
            </div>

            {/* Interests Grid */}
            <div className="flex flex-wrap gap-3 justify-center">
                {INTERESTS_OPTIONS.map((interest) => {
                    const isSelected = data.includes(interest)
                    return (
                        <motion.button
                            key={interest}
                            onClick={() => toggleInterest(interest)}
                            className={`
                px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center space-x-2
                ${isSelected
                                    ? 'bg-primary-500 text-white shadow-md transform scale-105'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }
                ${isRTL ? 'space-x-reverse' : ''}
              `}
                            whileHover={{ scale: isSelected ? 1.05 : 1.02 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span>{t(`interest_${interest}` as any)}</span>
                            {isSelected && <Check className="w-4 h-4" />}
                        </motion.button>
                    )
                })}
            </div>

            {/* Selection Count Hint */}
            <div className="text-center text-sm text-gray-500">
                {data.length}/10 {t('selected')}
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

export default InterestsStep
