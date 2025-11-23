import { useState, useCallback, useRef, useEffect } from 'react'
import { RegistrationState, RegistrationData, REGISTRATION_STEPS } from '../types/Registration'
import {
  validateBasicInfo,
  validatePreferences,
  validateLocation,
  validateInterests,
  validateBio,
  validatePhotos
} from '../utils/validation'

const initialState: RegistrationState = {
  currentStep: 0,
  totalSteps: REGISTRATION_STEPS.length,
  data: {},
  steps: REGISTRATION_STEPS.map(step => ({ ...step })),
  isSubmitting: false,
  errors: {}
}

export function useRegistration() {
  const [state, setState] = useState<RegistrationState>(initialState)
  const stateRef = useRef(state)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  const updateData = useCallback((stepData: Partial<RegistrationData>) => {
    setState(prev => ({
      ...prev,
      data: { ...prev.data, ...stepData }
    }))
  }, [])

  const validateCurrentStep = useCallback(() => {
    const { currentStep, data } = stateRef.current
    const stepId = REGISTRATION_STEPS[currentStep].id

    let validation = { isValid: false, errors: [] as string[] }

    switch (stepId) {
      case 'basic-info':
        validation = validateBasicInfo(data.basicInfo || {})
        break
      case 'preferences':
        validation = validatePreferences(data.preferences || {})
        break
      case 'location':
        validation = validateLocation(data.location || {})
        break
      case 'interests':
        validation = validateInterests(data.interests || [])
        break
      case 'bio':
        validation = validateBio(data.bio || '')
        break
      case 'photos':
        validation = validatePhotos(data.photos || [])
        break
    }

    setState(prev => {
      // Check if validation status actually changed to avoid unnecessary re-renders
      const currentStepObj = prev.steps[currentStep]
      const prevErrors = prev.errors[stepId] || []

      const isValidChanged = currentStepObj.isValid !== validation.isValid
      const errorsChanged = JSON.stringify(prevErrors) !== JSON.stringify(validation.errors)

      if (!isValidChanged && !errorsChanged) {
        return prev
      }

      return {
        ...prev,
        steps: prev.steps.map((step, index) =>
          index === currentStep
            ? { ...step, isValid: validation.isValid }
            : step
        ),
        errors: {
          ...prev.errors,
          [stepId]: validation.errors
        }
      }
    })

    return validation.isValid
  }, [])

  const nextStep = useCallback(() => {
    const isValid = validateCurrentStep()
    const { currentStep, totalSteps } = stateRef.current

    if (isValid && currentStep < totalSteps - 1) {
      setState(prev => ({
        ...prev,
        currentStep: prev.currentStep + 1,
        steps: prev.steps.map((step, index) =>
          index === prev.currentStep
            ? { ...step, isComplete: true }
            : step
        )
      }))
    }
  }, [validateCurrentStep])

  const previousStep = useCallback(() => {
    setState(prev => {
      if (prev.currentStep > 0) {
        return {
          ...prev,
          currentStep: prev.currentStep - 1
        }
      }
      return prev
    })
  }, [])

  const goToStep = useCallback((stepIndex: number) => {
    const { totalSteps } = stateRef.current
    if (stepIndex >= 0 && stepIndex < totalSteps) {
      setState(prev => ({
        ...prev,
        currentStep: stepIndex
      }))
    }
  }, [])

  const submitRegistration = useCallback(async () => {
    setState(prev => ({ ...prev, isSubmitting: true }))

    try {
      // Here you would submit to your API
      console.log('Submitting registration data:', stateRef.current.data)

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      return { success: true }
    } catch (error) {
      return { success: false, error: 'Failed to submit registration' }
    } finally {
      setState(prev => ({ ...prev, isSubmitting: false }))
    }
  }, [])

  return {
    ...state,
    updateData,
    nextStep,
    previousStep,
    goToStep,
    validateCurrentStep,
    submitRegistration
  }
}