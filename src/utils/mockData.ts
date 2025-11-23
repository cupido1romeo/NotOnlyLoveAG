import { User, Match } from '../types/User'
import { generateConversationStarter, generateFollowUpMessage } from '../services/messageGenerator'

export const mockCurrentUser: User = {
  id: 'current-user',
  name: 'أنت',
  age: 25,
  gender: 'man',
  bio: 'أحب القهوة والسفر والمحادثات الممتعة! أبحث عن شخص مميز لاستكشاف المدينة معه ☕✈️',
  photos: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&crop=face',
  ],
  location: {
    name: 'الرياض، السعودية',
    coordinates: { lat: 24.7136, lng: 46.6753 },
    city: 'الرياض',
    country: 'السعودية'
  },
  interests: ['Sports', 'Travel', 'Photography', 'الرياضة'],
  occupation: 'مطور برمجيات',
  education: 'جامعة الملك سعود',
  lookingForGender: 'woman',
  lookingForAgeRange: { min: 22, max: 30 },
  isRegistrationComplete: true
}

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'نورا الأحمد',
    age: 23,
    gender: 'woman' as const,
    bio: '✨ فنانة ومصممة ✨\nأحب الرسم والقراءة واستكشاف المقاهي الجديدة. أبحث عن شخص يقدر الفن والثقافة!',
    photos: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1548142813-c348350df52b?w=400&h=600&fit=crop&crop=face',
    ],
    location: {
      name: 'الرياض، السعودية',
      coordinates: { lat: 24.7136, lng: 46.6753 },
      city: 'الرياض',
      country: 'السعودية'
    },
    interests: ['الفن', 'القراءة', 'الموسيقى', 'السفر'],
    occupation: 'مصممة جرافيك',
    distance: 2,
    lookingForGender: 'man' as const,
    lookingForAgeRange: { min: 24, max: 32 },
    isRegistrationComplete: true
  },
  {
    id: '2',
    name: 'أحمد الغامدي',
    age: 28,
    gender: 'man' as const,
    bio: 'رائد أعمال ومحب للطبخ 🍳👨‍🍳\nأحب تجربة المطاعم الجديدة والطبخ. إذا كنت تحب الأكل الطيب، اسحب يمين!',
    photos: [
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&crop=face',
    ],
    location: {
      name: 'جدة، السعودية',
      coordinates: { lat: 21.4225, lng: 39.8262 },
      city: 'جدة',
      country: 'السعودية'
    },
    interests: ['الطبخ', 'ريادة الأعمال', 'السفر', 'القهوة'],
    occupation: 'مؤسس شركة ناشئة',
    distance: 5,
    lookingForGender: 'woman' as const,
    lookingForAgeRange: { min: 23, max: 33 },
    isRegistrationComplete: true
  },
  {
    id: '3',
    name: 'ريم السبيعي',
    age: 26,
    gender: 'woman' as const,
    bio: 'مدربة رقص ومحبة للحياة 💃🎵\nشغوفة بالحركة والموسيقى وإدخال السعادة على الناس. تعال نرقص مع الحياة!',
    photos: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=600&fit=crop&crop=face',
    ],
    location: {
      name: 'الدمام، السعودية',
      coordinates: { lat: 26.4367, lng: 50.1032 },
      city: 'الدمام',
      country: 'السعودية'
    },
    interests: ['Art', 'Music', 'Reading'],
    occupation: 'مدربة رقص',
    distance: 8,
    lookingForGender: 'man' as const,
    lookingForAgeRange: { min: 25, max: 35 },
    isRegistrationComplete: true
  },
  {
    id: '4',
    name: 'فهد القحطاني',
    age: 30,
    gender: 'man' as const,
    bio: 'عاشق المغامرات ⛰️⛺\nتسلق الجبال ومشي المسافات الطويلة. أبحث عن شريك في المغامرات القادمة!',
    photos: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop&crop=face',
    ],
    location: {
      name: 'أبها، السعودية',
      coordinates: { lat: 18.2164, lng: 42.5053 },
      city: 'أبها',
      country: 'السعودية'
    },
    interests: ['Fashion', 'Travel', 'Photography'],
    occupation: 'مرشد سياحي',
    distance: 12,
    lookingForGender: 'woman' as const,
    lookingForAgeRange: { min: 20, max: 40 },
    isRegistrationComplete: true
  },
  {
    id: '5',
    name: 'لينا الزهراني',
    age: 24,
    gender: 'woman' as const,
    bio: 'عاشقة الكتب والقطط 📚🐱\nأقضي أيامي في القراءة بمقاهي المدينة. أبحث عن شخص يحب المحادثات العميقة!',
    photos: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop&crop=face',
    ],
    location: {
      name: 'مكة المكرمة، السعودية',
      coordinates: { lat: 21.3891, lng: 39.8579 },
      city: 'مكة المكرمة',
      country: 'السعودية'
    },
    interests: ['Cooking', 'Nature', 'Fitness', 'Education', 'المتاحف'],
    occupation: 'أمنية مكتبة',
    distance: 3,
    lookingForGender: 'man' as const,
    lookingForAgeRange: { min: 22, max: 30 },
    isRegistrationComplete: true
  },
  {
    id: '6',
    name: 'عبدالله النعيمي',
    age: 27,
    gender: 'man' as const,
    bio: 'موسيقي ومنتج موسيقي 🎵🎧\nأعزف على العود وأحب جميع أنواع الموسيقى. تعال نخرج ألحان جميلة سوياً!',
    photos: [
      'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=600&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=600&fit=crop&crop=face',
    ],
    location: {
      name: 'الطائف، السعودية',
      coordinates: { lat: 21.2854, lng: 40.4222 },
      city: 'الطائف',
      country: 'السعودية'
    },
    interests: ['Technology', 'Gaming', 'Movies'],
    occupation: 'منتج موسيقي',
    distance: 6,
    lookingForGender: 'woman' as const,
    lookingForAgeRange: { min: 20, max: 35 },
    isRegistrationComplete: true
  }
]

// Helper function to generate dynamic messages for matches
function generateDynamicMatch(
  matchId: string,
  user: User,
  daysAgo: number,
  hoursAgo: number,
  isUserMessage: boolean = false
): Match {
  const matchedAt = new Date(Date.now() - (daysAgo * 86400000))
  const sentAt = new Date(Date.now() - (hoursAgo * 3600000))

  let messageContent: string
  if (isUserMessage) {
    // Generate user's message (questions work well for engagement)
    messageContent = generateFollowUpMessage(mockCurrentUser, user, [], {
      language: 'ar',
      tone: 'casual',
      category: 'question'
    })
  } else {
    // Generate the matched user's conversation starter
    messageContent = generateConversationStarter(user, mockCurrentUser, {
      language: 'ar',
      tone: 'friendly',
      personalizeLevel: 'medium'
    })
  }

  return {
    id: matchId,
    user: user,
    matchedAt: matchedAt,
    lastMessage: {
      id: `msg-${matchId.split('-')[1]}`,
      senderId: isUserMessage ? mockCurrentUser.id : user.id,
      receiverId: isUserMessage ? user.id : mockCurrentUser.id,
      content: messageContent,
      sentAt: sentAt,
      read: !isUserMessage // User messages are read, incoming messages might not be
    }
  }
}

export const mockMatches: Match[] = [
  generateDynamicMatch('match-1', mockUsers[0], 1, 2, false), // Noura Al-Ahmed sent message 2 hours ago
  generateDynamicMatch('match-2', mockUsers[1], 3, 1, true),  // Current user sent message 1 hour ago
  generateDynamicMatch('match-3', mockUsers[4], 0, 0.5, false) // New match from 30 minutes ago
]