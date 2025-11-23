import { createContext, useContext, useReducer, ReactNode } from 'react'
import { User, AppState, Match, SwipeAction } from '../types/User'
import { mockCurrentUser, mockUsers, mockMatches } from '../utils/mockData'
import { generateConversationStarter } from '../services/messageGenerator'

interface AppContextType extends AppState {
  login: (user: User) => void
  logout: () => void
  swipeUser: (userId: string, action: 'like' | 'pass') => void
  addMatch: (user: User) => void
  toggleLanguage: () => void
}

type AppAction =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'SWIPE_USER'; payload: SwipeAction }
  | { type: 'ADD_MATCH'; payload: User }
  | { type: 'REMOVE_USER'; payload: string }
  | { type: 'TOGGLE_LANGUAGE' }

const AppContext = createContext<AppContextType | undefined>(undefined)

const initialState: AppState = {
  currentUser: mockCurrentUser,
  potentialMatches: mockUsers,
  matches: mockMatches,
  swipeHistory: [],
  language: 'en'
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        currentUser: action.payload
      }

    case 'LOGOUT':
      return {
        ...state,
        currentUser: null
      }

    case 'SWIPE_USER':
      const newSwipeHistory = [...state.swipeHistory, action.payload]

      // If it's a like, potentially create a match (simulate 30% match rate)
      if (action.payload.action === 'like' && Math.random() < 0.3) {
        const likedUser = state.potentialMatches.find(u => u.id === action.payload.userId)
        if (likedUser && state.currentUser) {
          // Generate a dynamic conversation starter from the matched user
          const conversationStarter = generateConversationStarter(
            likedUser,
            state.currentUser,
            {
              language: state.language,
              tone: 'friendly',
              personalizeLevel: 'medium',
              includeEmoji: true
            }
          )

          const newMatch: Match = {
            id: `match-${Date.now()}`,
            user: likedUser,
            matchedAt: new Date(),
            lastMessage: {
              id: `msg-${Date.now()}`,
              senderId: likedUser.id,
              receiverId: state.currentUser.id,
              content: conversationStarter,
              sentAt: new Date(Date.now() + Math.random() * 300000), // Random delay 0-5 minutes
              read: false
            }
          }

          return {
            ...state,
            potentialMatches: state.potentialMatches.filter(u => u.id !== action.payload.userId),
            matches: [...state.matches, newMatch],
            swipeHistory: newSwipeHistory
          }
        }
      }

      return {
        ...state,
        potentialMatches: state.potentialMatches.filter(u => u.id !== action.payload.userId),
        swipeHistory: newSwipeHistory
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

    case 'REMOVE_USER':
      return {
        ...state,
        potentialMatches: state.potentialMatches.filter(u => u.id !== action.payload)
      }

    case 'TOGGLE_LANGUAGE':
      return {
        ...state,
        language: state.language === 'ar' ? 'en' : 'ar'
      }

    default:
      return state
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const login = (user: User) => {
    dispatch({ type: 'LOGIN', payload: user })
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
  }

  const swipeUser = (userId: string, action: 'like' | 'pass') => {
    const swipeAction: SwipeAction = {
      userId,
      action,
      timestamp: new Date()
    }
    dispatch({ type: 'SWIPE_USER', payload: swipeAction })
  }

  const addMatch = (user: User) => {
    dispatch({ type: 'ADD_MATCH', payload: user })
  }

  const toggleLanguage = () => {
    dispatch({ type: 'TOGGLE_LANGUAGE' })
  }

  const value: AppContextType = {
    ...state,
    login,
    logout,
    swipeUser,
    addMatch,
    toggleLanguage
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