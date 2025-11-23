import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from '../../hooks/useTranslation'

interface BioStepProps {
    data: string
    onUpdate: (bio: string) => void
    errors: string[]
}

const BioStep: React.FC<BioStepProps> = ({ data = '', onUpdate, errors }) => {
    const { t, isRTL } = useTranslation()
    const maxLength = 500

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const value = e.target.value
        if (value.length <= maxLength) {
            onUpdate(value)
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
                    {t('aboutYou')}
                </h2>
                <p className="text-gray-600">
                    {t('bioDescription')}
                </p>
            </div>

            {/* Bio Input */}
            <div className="space-y-2">
                <div className="relative">
                    <textarea
                        value={data}
                        onChange={handleChange}
                        placeholder={t('writeBio')}
                        rows={6}
                        className={`
              w-full p-4 border-2 rounded-xl transition-all outline-none resize-none
              ${errors.length > 0 ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-primary-500'}
            `}
                        dir={isRTL ? 'rtl' : 'ltr'}
                    />
                    <div className={`absolute bottom-3 text-xs text-gray-400 ${isRTL ? 'left-3' : 'right-3'}`}>
                        {t('charactersLeft', { count: (maxLength - data.length).toString() })}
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

export default BioStep
