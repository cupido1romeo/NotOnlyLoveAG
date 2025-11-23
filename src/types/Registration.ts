import { Gender, LookingForGender, AgeRange, Location } from './User'

// Re-export types for convenience
export type { Gender, LookingForGender, AgeRange, Location }

export interface RegistrationStep {
  id: string
  title: string
  isComplete: boolean
  isValid: boolean
}

export interface BasicInfo {
  name: string
  age: number
  gender: Gender
}

export interface Preferences {
  lookingForGender: LookingForGender
  lookingForAgeRange: AgeRange
}

export interface PhotoUpload {
  file: File
  preview: string
  id: string
}

export interface RegistrationData {
  basicInfo: Partial<BasicInfo>
  preferences: Partial<Preferences>
  location: Partial<Location>
  interests: string[]
  bio: string
  photos: PhotoUpload[]
}

export interface RegistrationState {
  currentStep: number
  totalSteps: number
  data: Partial<RegistrationData>
  steps: RegistrationStep[]
  isSubmitting: boolean
  errors: Record<string, string[]>
}

export interface ValidationError {
  field: string
  message: string
}

export const REGISTRATION_STEPS = [
  { id: 'basic-info', title: 'Basic Information', isComplete: false, isValid: false },
  { id: 'preferences', title: 'Preferences', isComplete: false, isValid: false },
  { id: 'location', title: 'Location', isComplete: false, isValid: false },
  { id: 'interests', title: 'Interests', isComplete: false, isValid: false },
  { id: 'bio', title: 'About You', isComplete: false, isValid: false },
  { id: 'photos', title: 'Photos', isComplete: false, isValid: false },
] as const

export const INTERESTS_OPTIONS = [
  'Sports', 'Music', 'Reading', 'Cooking', 'Travel', 'Photography',
  'Movies', 'Art', 'Technology', 'Gaming', 'Nature', 'Fitness',
  'Culture', 'Education', 'Business', 'Fashion', 'Cars', 'Pets'
] as const