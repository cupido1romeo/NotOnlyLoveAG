import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// For development without Supabase setup, use mock or real client
let supabaseClient: any
let authHelpers: any

if (!supabaseUrl || !supabaseKey || supabaseUrl === 'your_supabase_project_url') {
  console.warn('Using mock Supabase client - configure .env.local for real database')
  // Use mock implementation
  supabaseClient = {
    auth: {
      signUp: async () => ({ data: { user: { id: 'mock-user', email: 'test@example.com' } }, error: null }),
      signInWithPassword: async () => ({ data: { user: { id: 'mock-user', email: 'test@example.com' } }, error: null }),
      signInWithOAuth: async () => ({ data: null, error: null }),
      signOut: async () => ({ error: null }),
      getSession: async () => ({ data: { session: null }, error: null }),
      getUser: async () => ({ data: null, error: null }),
      resetPasswordForEmail: async () => ({ data: null, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { } } } })
    }
  }

  authHelpers = {
    signUp: async () => ({ data: { user: null, session: null }, error: null }),
    signIn: async () => ({ data: { user: null, session: null }, error: null }),
    signInWithProvider: async () => ({ data: { url: null }, error: null }),
    signOut: async () => ({ error: null }),
    getSession: async () => ({ data: { session: null }, error: null }),
    getCurrentUser: async () => ({ data: { user: null }, error: null }),
    resetPassword: async () => ({ data: {}, error: null })
  }
} else {
  supabaseClient = createClient(supabaseUrl, supabaseKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  })

  // Auth helper functions for real Supabase
  authHelpers = {
    // Sign up with email and password
    signUp: async (email: string, password: string) => {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
      })
      return { data, error }
    },

    // Sign in with email and password
    signIn: async (email: string, password: string) => {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password,
      })
      return { data, error }
    },

    // Sign in with OAuth providers
    signInWithProvider: async (provider: 'google' | 'facebook') => {
      const { data, error } = await supabaseClient.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      })
      return { data, error }
    },

    // Sign out
    signOut: async () => {
      const { error } = await supabaseClient.auth.signOut()
      return { error }
    },

    // Get current session
    getSession: async () => {
      const { data, error } = await supabaseClient.auth.getSession()
      return { data, error }
    },

    // Get current user
    getCurrentUser: async () => {
      const { data, error } = await supabaseClient.auth.getUser()
      return { data, error }
    },

    // Reset password
    resetPassword: async (email: string) => {
      const { data, error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`
      })
      return { data, error }
    }
  }
}

export const supabase = supabaseClient
export const auth = authHelpers