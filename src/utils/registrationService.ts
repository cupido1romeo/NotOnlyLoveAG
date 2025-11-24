import { supabase } from '../lib/supabase'
import { userDb, photoDb, interestDb } from '../lib/database'
import { RegistrationData } from '../types/Registration'
import { User as SupabaseUser } from '@supabase/supabase-js'

export class RegistrationService {
  static async completeRegistration(user: SupabaseUser, registrationData: RegistrationData) {
    try {
      // 1. Create or update user profile
      const userData = {
        id: user.id,
        email: user.email!,
        name: registrationData.basicInfo.name!,
        age: registrationData.basicInfo.age!,
        gender: registrationData.basicInfo.gender!,
        bio: registrationData.bio || '',
        location_lat: registrationData.location.coordinates?.lat,
        location_lng: registrationData.location.coordinates?.lng,
        city: registrationData.location.city || registrationData.location.name,
        country: registrationData.location.country,
        looking_for_gender: registrationData.preferences.lookingForGender!,
        looking_for_age_min: registrationData.preferences.lookingForAgeRange?.min ?? 18,
        looking_for_age_max: registrationData.preferences.lookingForAgeRange?.max ?? 50
      }

      // Check if user exists
      const { data: existingUser } = await userDb.getById(user.id)

      let userResult
      if (existingUser) {
        userResult = await userDb.update(user.id, userData)
      } else {
        userResult = await userDb.create(userData)
      }

      if (userResult.error) {
        throw new Error(`Failed to save user data: ${userResult.error.message}`)
      }

      // 2. Save photos
      if (registrationData.photos && registrationData.photos.length > 0) {
        // First, upload photos to Supabase Storage
        const photoUrls = await this.uploadPhotos(user.id, registrationData.photos)

        // Then save photo records to database
        for (let i = 0; i < photoUrls.length; i++) {
          const photoResult = await photoDb.add(
            user.id,
            photoUrls[i],
            i === 0, // First photo is primary
            i
          )

          if (photoResult.error) {
            console.error(`Failed to save photo ${i}:`, photoResult.error)
          }
        }
      }

      // 3. Save interests
      if (registrationData.interests && registrationData.interests.length > 0) {
        // Get all interests from database to match names with IDs
        const { data: allInterests } = await interestDb.getAll()
        if (allInterests) {
          const selectedInterestIds = allInterests
            .filter((interest: { name: string; name_ar: string }) =>
              registrationData.interests.includes(interest.name) ||
              registrationData.interests.includes(interest.name_ar)
            )
            .map((interest: { id: string }) => interest.id)

          const interestResult = await interestDb.replaceUserInterests(user.id, selectedInterestIds)

          if (interestResult.error) {
            console.error('Failed to save interests:', interestResult.error)
          }
        }
      }

      // 4. Mark registration as complete
      const completeResult = await userDb.completeRegistration(user.id)
      if (completeResult.error) {
        throw new Error(`Failed to complete registration: ${completeResult.error.message}`)
      }

      return { success: true, data: completeResult.data }
    } catch (error) {
      console.error('Registration completion failed:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  }

  static async uploadPhotos(userId: string, photos: any[]): Promise<string[]> {
    const uploadPromises = photos.map(async (photo, index) => {
      try {
        // Create a unique filename
        const fileExt = photo.file.name.split('.').pop()
        const fileName = `${userId}/photo_${index}_${Date.now()}.${fileExt}`

        // Upload to Supabase Storage
        const { data, error } = await supabase.storage
          .from('user-photos')
          .upload(fileName, photo.file, {
            cacheControl: '3600',
            upsert: false
          })

        if (error) {
          throw error
        }

        // Get public URL
        const urlData = supabase.storage
          .from('user-photos')
          .getPublicUrl(fileName)

        return urlData.data.publicUrl
      } catch (error) {
        console.error(`Failed to upload photo ${index}:`, error)
        // Return the preview URL as fallback (this won't work in production)
        return photo.preview
      }
    })

    return Promise.all(uploadPromises)
  }

  static async createUserAfterSignup(user: SupabaseUser, basicInfo: { name: string; age: number; gender: any }) {
    try {
      // Create minimal user profile after signup
      const userData = {
        id: user.id,
        email: user.email!,
        name: basicInfo.name,
        age: basicInfo.age,
        gender: basicInfo.gender,
        looking_for_gender: 'both' as const,
        looking_for_age_min: 18,
        looking_for_age_max: 50
      }

      const result = await userDb.create(userData)
      return result
    } catch (error) {
      console.error('Failed to create user profile:', error)
      return { data: null, error }
    }
  }
}