import { BasicInfo, Preferences, Location, PhotoUpload } from '../types/Registration'

export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

export const validateBasicInfo = (data: Partial<BasicInfo>): ValidationResult => {
  const errors: string[] = []

  if (!data.name || data.name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long')
  }

  if (!data.age || data.age < 18 || data.age > 100) {
    errors.push('Age must be between 18 and 100')
  }

  if (!data.gender) {
    errors.push('Please select your gender')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validatePreferences = (data: Partial<Preferences>): ValidationResult => {
  const errors: string[] = []

  if (!data.lookingForGender) {
    errors.push('Please select who you are looking for')
  }

  if (!data.lookingForAgeRange || 
      data.lookingForAgeRange.min < 18 || 
      data.lookingForAgeRange.max > 100 ||
      data.lookingForAgeRange.min > data.lookingForAgeRange.max) {
    errors.push('Please select a valid age range (18-100)')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validateLocation = (data: Partial<Location>): ValidationResult => {
  const errors: string[] = []

  if (!data.name || data.name.trim().length < 2) {
    errors.push('Please select or enter a valid location')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validateInterests = (interests: string[]): ValidationResult => {
  const errors: string[] = []

  if (interests.length < 3) {
    errors.push('Please select at least 3 interests')
  }

  if (interests.length > 10) {
    errors.push('Please select no more than 10 interests')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validateBio = (bio: string): ValidationResult => {
  const errors: string[] = []

  if (!bio || bio.trim().length < 10) {
    errors.push('Bio must be at least 10 characters long')
  }

  if (bio.length > 500) {
    errors.push('Bio must be no more than 500 characters')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validatePhotos = (photos: PhotoUpload[]): ValidationResult => {
  const errors: string[] = []

  if (photos.length < 1) {
    errors.push('Please upload at least 1 photo')
  }

  if (photos.length > 6) {
    errors.push('Please upload no more than 6 photos')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}