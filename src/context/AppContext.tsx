import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react'
import { User, AppState, Match, SwipeAction } from '../types/User'
import { useAuth } from './AuthContext'
import { userDb, swipeDb, matchDb } from '../lib/database'

interface AppContextType extends AppState {
  swipeUser: (userId: string, action: 'like' | 'pass') => Promise<void>
  addMatch: (user: User) => void
  toggleLanguage: () => void
  refreshMatches: () => Promise<void>
}

type AppAction =
  | { type: 'SWIPE_USER'; payload: SwipeAction }
  | { type: 'ADD_MATCH'; payload: User }
  | { type: 'SET_MATCHES'; payload: Match[] }
  | { type: 'SET_POTENTIAL_MATCHES'; payload: User[] }
  | { type: 'TOGGLE_LANGUAGE' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }

const AppContext = createContext<AppContextType | undefined>(undefined)

const initialState: AppState = {
  currentUser: null,
  potentialMatches: [],
  matches: [],
  swipeHistory: [],
  language: 'en',
  isLoading: false,
  error: null
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SWIPE_USER':
      return {
        ...state,
        potentialMatches: state.potentialMatches.filter(u => u.id !== action.payload.userId),
        swipeHistory: [...state.swipeHistory, action.payload]
      }

    case 'ADD_MATCH':
      const match: Match = {
        id: `match-${Date.now()}`,
        user: action.payload,
        matchedAt: new Date()
      }
      return {
        ...state,
        matches: [...state.matches, match]
      }

    case 'SET_MATCHES':
      return {
        ...state,
        matches: action.payload
      }

    case 'SET_POTENTIAL_MATCHES':
      return {
        ...state,
        potentialMatches: action.payload
      }

    case 'TOGGLE_LANGUAGE':
      return {
        ...state,
        language: state.language === 'ar' ? 'en' : 'ar'
      }

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      }

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload
      }

    default:
      return state
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  const { user, profile } = useAuth()

  // Load user data when profile is available
  useEffect(() => {
    if (profile) {
      loadUserData(profile.id)
    }
  }, [profile])

  const loadUserData = async (userId: string) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const [potentialMatchesResult, matchesResult] = await Promise.all([
        userDb.getPotentialMatches(userId),
        matchDb.getByUserId(userId)
      ])

      if (potentialMatchesResult.data) {
        // Convert DB users to App users if necessary, or ensure types match
        // Assuming types match for now or casting
        dispatch({ type: 'SET_POTENTIAL_MATCHES', payload: potentialMatchesResult.data as any })
      }

      if (matchesResult.data) {
        const formattedMatches = matchesResult.data.map((m: any) => {
          const otherUser = m.user1_id === userId ? m.user2 : m.user1
          return {
            id: m.id,
            user: otherUser, // You might need to format this user object too
            matchedAt: new Date(m.created_at),
            // lastMessage: ... // Fetch if needed
          }
        })
        dispatch({ type: 'SET_MATCHES', payload: formattedMatches })
      }
    } catch (error) {
      console.error('Error loading user data:', error)
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load data' })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const swipeUser = async (userId: string, action: 'like' | 'pass') => {
    if (!profile) return

    // Optimistic update
    const swipeAction: SwipeAction = {
      userId,
      action,
      timestamp: new Date()
    }
    dispatch({ type: 'SWIPE_USER', payload: swipeAction })

    try {
      await swipeDb.create(profile.id, userId, action)

      // If it was a like, check if we got a new match
      if (action === 'like') {
        const { data: match } = await swipeDb.checkMatch(profile.id, userId)
        if (match) {
          // Create match record
          await matchDb.create(profile.id, userId)
          // Refresh matches
          await refreshMatches()
        }
      }
    } catch (error) {
      console.error('Error swiping:', error)
      dispatch({ type: 'SET_ERROR', payload: 'Failed to record swipe' })
    }
  }

  const addMatch = (user: User) => {
    dispatch({ type: 'ADD_MATCH', payload: user })
  }

  const toggleLanguage = () => {
    dispatch({ type: 'TOGGLE_LANGUAGE' })
  }

  const refreshMatches = async () => {
    if (profile) {
      const { data } = await matchDb.getByUserId(profile.id)
      if (data) {
        const formattedMatches = data.map((m: any) => {
          const otherUser = m.user1_id === profile.id ? m.user2 : m.user1
          return {
            id: m.id,
            user: otherUser,
            matchedAt: new Date(m.created_at)
          }
        })
        dispatch({ type: 'SET_MATCHES', payload: formattedMatches })
      }
    }
  }

  const value: AppContextType = {
    ...state,
    currentUser: profile, // Use profile from AuthContext
    swipeUser,
    addMatch,
    toggleLanguage,
    refreshMatches
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}