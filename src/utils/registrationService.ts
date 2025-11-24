import { supabase } from '../lib/supabase'
import { userDb, photoDb, interestDb } from '../lib/database'
import { RegistrationData } from '../types/Registration'
import { User as SupabaseUser } from '@supabase/supabase-js'

export class RegistrationService {
  static async completeRegistration(user: SupabaseUser, registrationData: RegistrationData) {
    try {
      console.log('RegistrationService: Starting registration completion...')
      console.log('RegistrationService: User ID:', user.id)
      console.log('RegistrationService: Registration data:', registrationData)

      // 1. Create or update user profile using upsert
      console.log('RegistrationService: Step 1 - Creating user data object...')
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
      console.log('RegistrationService: User data prepared:', userData)

      // Try to create user first, if it fails (user exists), update instead
      console.log('RegistrationService: Attempting to create user...')

      let savedUser
      let userError

      // First try to create
      const createResult = await userDb.create(userData)

      if (createResult.error) {
        // If create failed (likely user already exists), try update
        console.log('RegistrationService: Create failed, trying update...', createResult.error)
        const updateResult = await userDb.update(user.id, userData)
        savedUser = updateResult.data
        userError = updateResult.error
      } else {
        savedUser = createResult.data
        userError = null
      }

      console.log('RegistrationService: User save result:', { data: savedUser, error: userError })

      if (userError) {
        throw new Error(`Failed to save user data: ${userError.message}`)
      }

      // 2. Save photos
      console.log('RegistrationService: Step 2 - Saving photos...')
      if (registrationData.photos && registrationData.photos.length > 0) {
        console.log(`RegistrationService: Uploading ${registrationData.photos.length} photos...`)
        // First, upload photos to Supabase Storage
        const photoUrls = await this.uploadPhotos(user.id, registrationData.photos)
        console.log('RegistrationService: Photo URLs:', photoUrls)

        // Then save photo records to database
        for (let i = 0; i < photoUrls.length; i++) {
          console.log(`RegistrationService: Saving photo ${i + 1}/${photoUrls.length}...`)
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
      } else {
        console.log('RegistrationService: No photos to upload')
      }

      // 3. Save interests
      console.log('RegistrationService: Step 3 - Saving interests...')
      if (registrationData.interests && registrationData.interests.length > 0) {
        console.log(`RegistrationService: Processing ${registrationData.interests.length} interests...`)
        // Get all interests from database to match names with IDs
        const { data: allInterests } = await interestDb.getAll()
        console.log('RegistrationService: All interests from DB:', allInterests)

        if (allInterests) {
          const selectedInterestIds = allInterests
            .filter((interest: { name: string; name_ar: string }) =>
              registrationData.interests.includes(interest.name) ||
              registrationData.interests.includes(interest.name_ar)
            )
            .map((interest: { id: string }) => interest.id)

          console.log('RegistrationService: Selected interest IDs:', selectedInterestIds)
          const interestResult = await interestDb.replaceUserInterests(user.id, selectedInterestIds)

          if (interestResult.error) {
            console.error('Failed to save interests:', interestResult.error)
          }
        }
      } else {
        console.log('RegistrationService: No interests to save')
      }

      // 4. Mark registration as complete
      console.log('RegistrationService: Step 4 - Marking registration as complete...')
      const completeResult = await userDb.completeRegistration(user.id)
      console.log('RegistrationService: Complete registration result:', completeResult)

      if (completeResult.error) {
        throw new Error(`Failed to complete registration: ${completeResult.error.message}`)
      }

      console.log('RegistrationService: Registration completed successfully!')
      return { success: true, data: completeResult.data }
    } catch (error) {
      console.error('RegistrationService: Registration completion failed with error:', error)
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
        const { error } = await supabase.storage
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