import { supabase } from './supabase'
import { Gender, LookingForGender } from '../types/User'

export type DatabaseUser = {
  id: string
  email: string
  name: string
  age: number
  gender: Gender
  bio?: string
  location_lat?: number
  location_lng?: number
  city?: string
  country?: string
  looking_for_gender: LookingForGender
  looking_for_age_min: number
  looking_for_age_max: number
  is_registration_complete: boolean
  last_active?: string
  created_at: string
  updated_at: string
}

export type DatabasePhoto = {
  id: string
  user_id: string
  url: string
  is_primary: boolean
  order_index: number
  created_at: string
}

export type DatabaseInterest = {
  id: string
  name: string
  name_ar: string
  created_at: string
}

// User operations
export const userDb = {
  // Create new user profile
  create: async (userData: {
    id: string
    email: string
    name: string
    age: number
    gender: Gender
    bio?: string
    location_lat?: number
    location_lng?: number
    city?: string
    country?: string
    looking_for_gender: LookingForGender
    looking_for_age_min: number
    looking_for_age_max: number
  }) => {
    const { data, error } = await supabase
      .from('users')
      .insert([userData])
      .select()
      .single()

    return { data, error }
  },

  // Get user by ID
  getById: async (id: string) => {
    const { data, error } = await supabase
      .from('users')
      .select(`
        *,
        photos(*),
        user_interests(
          interests(*)
        )
      `)
      .eq('id', id)
      .single()

    return { data, error }
  },

  // Update user profile
  update: async (id: string, updates: Partial<DatabaseUser>) => {
    const { data, error } = await supabase
      .from('users')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    return { data, error }
  },

  // Get potential matches
  getPotentialMatches: async (userId: string, limit: number = 10) => {
    // First, get IDs of users already swiped on
    const { data: swipedUsers } = await supabase
      .from('swipes')
      .select('swiped_id')
      .eq('swiper_id', userId)

    const swipedIds = swipedUsers?.map((s: { swiped_id: string }) => s.swiped_id) || []

    // Then get potential matches, excluding swiped users
    let query = supabase
      .from('users')
      .select(`
        *,
        photos(*),
        user_interests(
          interests(*)
        )
      `)
      .neq('id', userId)
      .eq('is_registration_complete', true)
      .limit(limit)

    // Only add the not.in filter if there are swiped IDs
    if (swipedIds.length > 0) {
      query = query.not('id', 'in', `(${swipedIds.join(',')})`)
    }

    const { data, error } = await query

    return { data, error }
  },

  // Mark user as complete registration
  completeRegistration: async (id: string) => {
    const { data, error } = await supabase
      .from('users')
      .update({
        is_registration_complete: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()

    return { data, error }
  }
}

// Photo operations
export const photoDb = {
  // Add photo
  add: async (userId: string, url: string, isPrimary: boolean = false, orderIndex: number = 0) => {
    const { data, error } = await supabase
      .from('photos')
      .insert([{
        user_id: userId,
        url,
        is_primary: isPrimary,
        order_index: orderIndex
      }])
      .select()
      .single()

    return { data, error }
  },

  // Get user photos
  getByUserId: async (userId: string) => {
    const { data, error } = await supabase
      .from('photos')
      .select('*')
      .eq('user_id', userId)
      .order('order_index')

    return { data, error }
  },

  // Delete photo
  delete: async (photoId: string) => {
    const { data, error } = await supabase
      .from('photos')
      .delete()
      .eq('id', photoId)

    return { data, error }
  },

  // Set primary photo
  setPrimary: async (userId: string, photoId: string) => {
    // First, unset all primary photos for this user
    await supabase
      .from('photos')
      .update({ is_primary: false })
      .eq('user_id', userId)

    // Then set the selected photo as primary
    const { data, error } = await supabase
      .from('photos')
      .update({ is_primary: true })
      .eq('id', photoId)
      .eq('user_id', userId)
      .select()
      .single()

    return { data, error }
  }
}

// Interest operations
export const interestDb = {
  // Get all interests
  getAll: async () => {
    const { data, error } = await supabase
      .from('interests')
      .select('*')
      .order('name')

    return { data, error }
  },

  // Add user interests
  addToUser: async (userId: string, interestIds: string[]) => {
    const userInterests = interestIds.map(interestId => ({
      user_id: userId,
      interest_id: interestId
    }))

    const { data, error } = await supabase
      .from('user_interests')
      .insert(userInterests)

    return { data, error }
  },

  // Remove all user interests and add new ones
  replaceUserInterests: async (userId: string, interestIds: string[]) => {
    // First delete existing interests
    await supabase
      .from('user_interests')
      .delete()
      .eq('user_id', userId)

    // Then add new ones
    if (interestIds.length > 0) {
      return await interestDb.addToUser(userId, interestIds)
    }

    return { data: null, error: null }
  },

  // Get user interests
  getByUserId: async (userId: string) => {
    const { data, error } = await supabase
      .from('user_interests')
      .select(`
        interests(*)
      `)
      .eq('user_id', userId)

    return { data, error }
  }
}

// Swipe operations
export const swipeDb = {
  // Record a swipe
  create: async (swiperId: string, swipedId: string, action: 'like' | 'pass' | 'super_like') => {
    const { data, error } = await supabase
      .from('swipes')
      .insert([{
        swiper_id: swiperId,
        swiped_id: swipedId,
        action
      }])
      .select()
      .single()

    return { data, error }
  },

  // Check if there's a mutual like (match)
  checkMatch: async (user1Id: string, user2Id: string) => {
    const { data, error } = await supabase
      .from('swipes')
      .select('*')
      .eq('swiper_id', user2Id)
      .eq('swiped_id', user1Id)
      .eq('action', 'like')
      .single()

    return { data, error }
  }
}

// Match operations
export const matchDb = {
  // Create a match
  create: async (user1Id: string, user2Id: string) => {
    // Ensure user1Id is always smaller for consistent ordering
    const [smallerId, largerId] = [user1Id, user2Id].sort()

    const { data, error } = await supabase
      .from('matches')
      .insert([{
        user1_id: smallerId,
        user2_id: largerId
      }])
      .select()
      .single()

    return { data, error }
  },

  // Get user matches
  getByUserId: async (userId: string) => {
    const { data, error } = await supabase
      .from('matches')
      .select(`
        *,
        user1:user1_id(*),
        user2:user2_id(*)
      `)
      .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
      .order('created_at', { ascending: false })

    return { data, error }
  }
}

// Message operations
export const messageDb = {
  // Send a message
  send: async (matchId: string, senderId: string, content: string) => {
    const { data, error } = await supabase
      .from('messages')
      .insert([{
        match_id: matchId,
        sender_id: senderId,
        content
      }])
      .select()
      .single()

    return { data, error }
  },

  // Get messages for a match
  getByMatchId: async (matchId: string) => {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('match_id', matchId)
      .order('created_at', { ascending: true })

    return { data, error }
  },

  // Mark messages as read
  markAsRead: async (matchId: string, userId: string) => {
    const { data, error } = await supabase
      .from('messages')
      .update({ read: true })
      .eq('match_id', matchId)
      .neq('sender_id', userId) // Mark messages sent by others as read

    return { data, error }
  }
}