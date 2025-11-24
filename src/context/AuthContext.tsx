import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User as SupabaseUser, Session } from '@supabase/supabase-js'
import { supabase, auth } from '../lib/supabase'
import { userDb, DatabaseUser } from '../lib/database'
import { User as AppUser } from '../types/User'

interface AuthContextType {
  user: SupabaseUser | null
  profile: AppUser | null
  session: Session | null
  loading: boolean
  signUp: (email: string, password: string) => Promise<{ error: any }>
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signInWithProvider: (provider: 'google' | 'facebook') => Promise<{ error: any }>
  signOut: () => Promise<{ error: any }>
  resetPassword: (email: string) => Promise<{ error: any }>
  updateProfile: (updates: Partial<DatabaseUser>) => Promise<{ error: any }>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [profile, setProfile] = useState<AppUser | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  // Convert DatabaseUser to AppUser
  const convertToAppUser = (dbUser: any): AppUser => {
    return {
      id: dbUser.id,
      name: dbUser.name,
      age: dbUser.age,
      gender: dbUser.gender,
      bio: dbUser.bio || '',
      photos: dbUser.photos?.map((p: any) => p.url) || [],
      location: {
        name: dbUser.city && dbUser.country ? `${dbUser.city}, ${dbUser.country}` : '',
        coordinates: dbUser.location_lat && dbUser.location_lng ? {
          lat: dbUser.location_lat,
          lng: dbUser.location_lng
        } : undefined,
        city: dbUser.city,
        country: dbUser.country
      },
      interests: dbUser.user_interests?.map((ui: any) => ui.interests.name_ar || ui.interests.name) || [],
      lookingForGender: dbUser.looking_for_gender,
      lookingForAgeRange: {
        min: dbUser.looking_for_age_min,
        max: dbUser.looking_for_age_max
      },
      isRegistrationComplete: dbUser.is_registration_complete
    }
  }

  // Load user profile from database
  const loadUserProfile = async (userId: string) => {
    try {
      const { data, error } = await userDb.getById(userId)
      if (error) {
        // Don't log error if profile doesn't exist (expected for new signups)
        if (error.code === 'PGRST116') {
          console.log('AuthContext: No profile found for user (new signup)')
          return
        }
        console.error('Error loading user profile:', error)
        return
      }

      if (data) {
        setProfile(convertToAppUser(data))
      }
    } catch (error) {
      console.error('Error loading user profile:', error)
    }
  }

  // Refresh profile data
  const refreshProfile = async () => {
    if (user) {
      await loadUserProfile(user.id)
    }
  }

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      console.log('AuthContext: Getting initial session...')
      try {
        // Create a timeout promise to prevent infinite loading
        const timeoutPromise = new Promise<{ data: { session: Session | null } }>((_, reject) =>
          setTimeout(() => reject(new Error('Session retrieval timeout')), 3000)
        )

        // Race between session retrieval and timeout
        const { data } = await Promise.race([
          auth.getSession(),
          timeoutPromise
        ])

        // If no session and we are in development, attempt auto‑login using env vars
        if (!data.session?.user && process.env.NODE_ENV === 'development') {
          const devEmail = import.meta.env.VITE_DEV_AUTO_LOGIN_EMAIL
          const devPass = import.meta.env.VITE_DEV_AUTO_LOGIN_PASSWORD
          if (devEmail && devPass) {
            console.log('AuthContext: No session – attempting dev auto‑login')
            const { error } = await auth.signIn(devEmail, devPass)
            if (error) {
              console.error('Dev auto‑login failed:', error)
            } else {
              // The auth state change listener will pick up the new session
            }
          }
        }
      } catch (error) {
        console.error('AuthContext: Error getting initial session:', error)
        // Ensure we don't leave the app in a broken state
        setSession(null)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event: any, session: Session | null) => {
        setSession(session)
        setUser(session?.user ?? null)

        if (session?.user) {
          await loadUserProfile(session.user.id)
        } else {
          setProfile(null)
        }

        setLoading(false)
      }
    )

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  // Auth methods
  const signUp = async (email: string, password: string) => {
    const { error } = await auth.signUp(email, password)
    return { error }
  }

  const signIn = async (email: string, password: string) => {
    const { error } = await auth.signIn(email, password)
    return { error }
  }

  const signInWithProvider = async (provider: 'google' | 'facebook') => {
    const { error } = await auth.signInWithProvider(provider)
    return { error }
  }

  const signOut = async () => {
    const { error } = await auth.signOut()
    if (!error) {
      setUser(null)
      setProfile(null)
      setSession(null)
    }
    return { error }
  }

  const resetPassword = async (email: string) => {
    const { error } = await auth.resetPassword(email)
    return { error }
  }

  const updateProfile = async (updates: Partial<DatabaseUser>) => {
    if (!user) return { error: 'No user logged in' }

    const { error } = await userDb.update(user.id, updates)
    if (!error) {
      await refreshProfile()
    }
    return { error }
  }

  const value: AuthContextType = {
    user,
    profile,
    session,
    loading,
    signUp,
    signIn,
    signInWithProvider,
    signOut,
    resetPassword,
    updateProfile,
    refreshProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}