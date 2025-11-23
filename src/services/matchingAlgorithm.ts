import { User } from '../types/User'

/**
 * Get shared interests between two users
 */
export function getSharedInterests(user1: User, user2: User): string[] {
  if (!user1.interests || !user2.interests) {
    return []
  }
  
  return user1.interests.filter(interest => 
    user2.interests.includes(interest)
  )
}

/**
 * Calculate compatibility score between two users based on various factors
 */
export function calculateCompatibilityScore(user1: User, user2: User): number {
  let score = 0
  const maxScore = 100

  // Shared interests (40 points max)
  const sharedInterests = getSharedInterests(user1, user2)
  const interestScore = Math.min(40, (sharedInterests.length / Math.max(user1.interests.length, 1)) * 40)
  score += interestScore

  // Age compatibility (20 points max)
  const ageDiff = Math.abs(user1.age - user2.age)
  const ageScore = Math.max(0, 20 - ageDiff * 2)
  score += ageScore

  // Location proximity (20 points max)
  if (typeof user1.location === 'object' && typeof user2.location === 'object') {
    if (user1.location.city === user2.location.city) {
      score += 20
    } else if (user1.location.country === user2.location.country) {
      score += 10
    }
  }

  // Occupation compatibility (10 points max)
  if (user1.occupation && user2.occupation) {
    score += 10
  }

  // Education compatibility (10 points max)
  if (user1.education && user2.education) {
    score += 10
  }

  return Math.min(maxScore, Math.round(score))
}

/**
 * Check if a user matches another user's preferences
 */
export function matchesPreferences(user: User, potentialMatch: User): boolean {
  // Check gender preference
  const genderMatch = 
    user.lookingForGender === 'both' || 
    user.lookingForGender === potentialMatch.gender

  if (!genderMatch) return false

  // Check age range preference
  const ageMatch = 
    potentialMatch.age >= user.lookingForAgeRange.min && 
    potentialMatch.age <= user.lookingForAgeRange.max

  if (!ageMatch) return false

  return true
}

/**
 * Check if two users mutually match each other's preferences
 */
export function isMutualMatch(user1: User, user2: User): boolean {
  return matchesPreferences(user1, user2) && matchesPreferences(user2, user1)
}

/**
 * Filter potential matches based on user preferences
 */
export function filterPotentialMatches(user: User, potentialMatches: User[]): User[] {
  return potentialMatches.filter(match => matchesPreferences(user, match))
}

/**
 * Sort potential matches by compatibility score (highest first)
 */
export function sortByCompatibility(user: User, potentialMatches: User[]): User[] {
  return [...potentialMatches].sort((a, b) => {
    const scoreA = calculateCompatibilityScore(user, a)
    const scoreB = calculateCompatibilityScore(user, b)
    return scoreB - scoreA
  })
}

/**
 * Get top N most compatible matches
 */
export function getTopMatches(user: User, potentialMatches: User[], limit: number = 10): User[] {
  const filtered = filterPotentialMatches(user, potentialMatches)
  const sorted = sortByCompatibility(user, filtered)
  return sorted.slice(0, limit)
}

/**
 * Calculate distance between two locations (in km)
 * Uses Haversine formula for great-circle distance
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
    Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2)
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
  
  return Math.round(distance)
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180)
}
