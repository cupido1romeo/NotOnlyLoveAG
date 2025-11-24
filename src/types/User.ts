export type Gender = 'man' | 'woman' | 'non-binary'
export type LookingForGender = 'man' | 'woman' | 'both'

export interface AgeRange {
  min: number
  max: number
}

export interface Location {
  name: string
  coordinates?: {
    lat: number
    lng: number
  }
  city?: string
  country?: string
}

export interface User {
  id: string
  name: string
  age: number
  gender: Gender
  bio: string
  photos: string[]
  location: Location
  interests: string[]
  occupation?: string
  education?: string
  distance?: number
  // Registration-specific fields
  lookingForGender: LookingForGender
  lookingForAgeRange: AgeRange
  isRegistrationComplete: boolean
}

export interface Match {
  id: string
  user: User
  matchedAt: Date
  lastMessage?: Message
}

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  sentAt: Date
  read: boolean
}

export interface SwipeAction {
  userId: string
  action: 'like' | 'pass'
  timestamp: Date
}

export type Language = 'ar' | 'en'

export interface AppState {
  currentUser: User | null
  potentialMatches: User[]
  matches: Match[]
  swipeHistory: SwipeAction[]
  language: Language
  isLoading: boolean
  error: string | null
}