import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useRegistration } from '../hooks/useRegistration'
import { useTranslation } from '../hooks/useTranslation'
import { useAuth } from '../context/AuthContext'
import { RegistrationService } from '../utils/registrationService'
import BasicInfoStep from '../components/registration/BasicInfoStep'
import PreferencesStep from '../components/registration/PreferencesStep'
import LocationStep from '../components/registration/LocationStep'
import InterestsStep from '../components/registration/InterestsStep'
import BioStep from '../components/registration/BioStep'
import PhotosStep from '../components/registration/PhotosStep'
// Import other steps as we create them

const RegistrationPage: React.FC = () => {
  const navigate = useNavigate()
  const { t, isRTL } = useTranslation()
  const { user, refreshProfile } = useAuth()
  const {
    currentStep,
    totalSteps,
    data,
    steps,
    errors,
    isSubmitting,
    updateData,
    nextStep,
    previousStep,
    validateCurrentStep
  } = useRegistration()

  // Validate the current step whenever data changes
  useEffect(() => {
    validateCurrentStep()
  }, [data, currentStep, validateCurrentStep])

  const handleNext = () => {
    if (currentStep === totalSteps - 1) {
      handleSubmit()
    } else {
      nextStep()
    }
  }

  const handleSubmit = async () => {
    console.log('RegistrationPage: Submitting with user:', user)
    console.log('RegistrationPage: Registration data:', data)

    if (!user) {
      console.error('No user found for registration')
      return
    }

    try {
      console.log('RegistrationPage: Calling completeRegistration...')
      const result = await RegistrationService.completeRegistration(user, data as any)
      console.log('RegistrationPage: Registration result:', result)

      if (result.success) {
        console.log('RegistrationPage: Registration successful! Refreshing profile...')
        // Refresh the user profile to get the updated data
        await refreshProfile()
        console.log('RegistrationPage: Profile refreshed. Redirecting to /')
        navigate('/')
      } else {
        console.error('RegistrationPage: Registration failed:', result.error)
        alert(`Registration failed: ${result.error}`)
        // TODO: Show error message to user
      }
    } catch (error) {
      console.error('RegistrationPage: Exception during registration:', error)
      alert(`An error occurred: ${error}`)
    }
  }

  const renderStep = () => {
    const stepId = steps[currentStep].id
    const stepErrors = errors[stepId] || []

    switch (stepId) {
      case 'basic-info':
        return (
          <BasicInfoStep
            data={(data.basicInfo || {}) as any}
            onUpdate={(basicInfo) => updateData({ basicInfo })}
            errors={stepErrors}
          />
        )
      case 'preferences':
        return (
          <PreferencesStep
            data={(data.preferences || {}) as any}
            onUpdate={(preferences) => updateData({ preferences })}
            errors={stepErrors}
          />
        )
      case 'location':
        return (
          <LocationStep
            data={(data.location || {}) as any}
            onUpdate={(location) => updateData({ location })}
            errors={stepErrors}
          />
        )
      case 'interests':
        return (
          <InterestsStep
            data={data.interests || []}
            onUpdate={(interests) => updateData({ interests })}
            errors={stepErrors}
          />
        )
      case 'bio':
        return (
          <BioStep
            data={data.bio || ''}
            onUpdate={(bio) => updateData({ bio })}
            errors={stepErrors}
          />
        )
      case 'photos':
        return (
          <PhotosStep
            data={data.photos || []}
            onUpdate={(photos) => updateData({ photos })}
            errors={stepErrors}
          />
        )
      // Add other cases as we create the components
      default:
        return <div>Step not implemented yet</div>
    }
  }

  const isLastStep = currentStep === totalSteps - 1
  const canGoNext = steps[currentStep].isValid

  return (
    <div className={`min-h-screen bg-gradient-to-br from-primary-500 via-accent-500 to-sand-500 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-md mx-auto bg-white min-h-screen relative">
        {/* Header with Progress */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 z-10">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => currentStep === 0 ? navigate('/login') : previousStep()}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className={`w-5 h-5 text-gray-600 ${isRTL ? 'rotate-180' : ''}`} />
            </button>

            <div className="text-center">
              <h1 className="text-lg font-semibold text-gray-800">
                {t(steps[currentStep].id as any)}
              </h1>
              <p className="text-sm text-gray-500">
                {currentStep + 1} {t('of')} {totalSteps}
              </p>
            </div>

            <div className="w-9 h-9"></div> {/* Spacer */}
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="px-6 py-8 pb-32">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isRTL ? 20 : -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
          <div className="flex space-x-3">
            {currentStep > 0 && (
              <button
                onClick={previousStep}
                className="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 px-6 rounded-xl hover:bg-gray-200 transition-colors"
              >
                {t('back')}
              </button>
            )}

            <button
              onClick={handleNext}
              disabled={!canGoNext || isSubmitting}
              className="flex-1 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold py-3 px-6 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isLastStep ? t('complete') : t('next')}</span>
                  {isLastStep ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                  )}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegistrationPage