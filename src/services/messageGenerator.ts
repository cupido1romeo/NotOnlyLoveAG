import { User } from '../types/User'
import { 
  arabicTemplates, 
  englishTemplates, 
  timeBasedGreetings, 
  emojiSets, 
  MessageTemplate 
} from '../utils/messageTemplates'
import { getSharedInterests } from './matchingAlgorithm'

export interface MessageGenerationOptions {
  language: 'ar' | 'en' | 'both'
  tone: 'casual' | 'friendly' | 'flirty' | 'playful'
  category?: 'icebreaker' | 'interest' | 'compliment' | 'question' | 'location' | 'occupation'
  includeEmoji: boolean
  personalizeLevel: 'basic' | 'medium' | 'high'
}

const defaultOptions: MessageGenerationOptions = {
  language: 'ar',
  tone: 'friendly',
  includeEmoji: true,
  personalizeLevel: 'medium'
}

/**
 * Get current time period for greeting selection
 */
function getCurrentTimePeriod(): keyof typeof timeBasedGreetings {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 17) return 'afternoon'
  if (hour >= 17 && hour < 22) return 'evening'
  return 'night'
}

/**
 * Get random element from array
 */
function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

/**
 * Get random emoji from category
 */
function getRandomEmoji(category: keyof typeof emojiSets): string {
  return getRandomElement(emojiSets[category])
}

/**
 * Replace template variables with actual values
 */
function fillTemplate(
  template: string, 
  variables: Record<string, string>,
  includeEmoji: boolean = true
): string {
  let message = template
  
  // Replace variables
  Object.entries(variables).forEach(([key, value]) => {
    message = message.replace(new RegExp(`{${key}}`, 'g'), value)
  })
  
  // Add random emojis if not present and option enabled
  if (includeEmoji && !message.match(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F700}-\u{1F77F}]|[\u{1F780}-\u{1F7FF}]|[\u{1F800}-\u{1F8FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/u)) {
    message += ' ' + getRandomEmoji('happy')
  }
  
  return message
}

/**
 * Filter templates by criteria
 */
function filterTemplates(
  templates: MessageTemplate[], 
  options: MessageGenerationOptions
): MessageTemplate[] {
  return templates.filter(template => {
    if (options.category && template.category !== options.category) return false
    if (options.tone !== template.tone && options.personalizeLevel !== 'basic') return false
    return true
  })
}

/**
 * Generate variables for template personalization
 */
function generateVariables(
  sender: User, 
  receiver: User, 
  template: MessageTemplate
): Record<string, string> {
  const variables: Record<string, string> = {}
  const sharedInterests = getSharedInterests(sender, receiver)
  
  template.variables.forEach(variable => {
    switch (variable) {
      case 'name':
        variables.name = receiver.name.split(' ')[0] // First name only
        break
      case 'interest':
        if (sharedInterests.length > 0) {
          variables.interest = getRandomElement(sharedInterests)
        } else if (receiver.interests.length > 0) {
          variables.interest = getRandomElement(receiver.interests)
        } else {
          variables.interest = 'ط§ظ„ط£ظ†ط´ط·ط© ط§ظ„ظ…ظ…طھط¹ط©'
        }
        break
      case 'interest2':
        if (sharedInterests.length > 1) {
          const filteredInterests = sharedInterests.filter(i => i !== variables.interest)
          variables.interest2 = getRandomElement(filteredInterests)
        } else if (receiver.interests.length > 1) {
          const filteredInterests = receiver.interests.filter(i => i !== variables.interest)
          variables.interest2 = getRandomElement(filteredInterests)
        } else {
          variables.interest2 = 'ط§ظ„ظ‡ظˆط§ظٹط§طھ ط§ظ„ظ…ط´طھط±ظƒط©'
        }
        break
      case 'city':
        variables.city = typeof receiver.location === 'string' 
          ? receiver.location.split('طŒ')[0] 
          : receiver.location.city
        break
      case 'occupation':
        variables.occupation = receiver.occupation || 'ظ…ط¬ط§ظ„ظƒ ط§ظ„ظ…ظ‡ظ†ظٹ'
        break
    }
  })
  
  return variables
}

/**
 * Generate initial conversation message
 */
export function generateConversationStarter(
  sender: User,
  receiver: User,
  options: Partial<MessageGenerationOptions> = {}
): string {
  const opts = { ...defaultOptions, ...options }
  const templates = opts.language === 'en' ? englishTemplates : arabicTemplates
  
  // Filter templates based on compatibility and shared interests
  const sharedInterests = getSharedInterests(sender, receiver)
  let availableTemplates = filterTemplates(templates, opts)
  
  // Prioritize templates based on what we know about the match
  let preferredCategory: string | undefined
  
  if (sharedInterests.length >= 2) {
    preferredCategory = 'interest'
  } else if (receiver.occupation && sender.occupation) {
    preferredCategory = 'occupation'
  } else if (typeof receiver.location === 'object' && typeof sender.location === 'object' &&
             receiver.location.city === sender.location.city) {
    preferredCategory = 'location'
  } else {
    preferredCategory = 'icebreaker'
  }
  
  // Try to get template from preferred category first
  let categoryTemplates = availableTemplates.filter(t => t.category === preferredCategory)
  if (categoryTemplates.length === 0) {
    categoryTemplates = availableTemplates.filter(t => t.category === 'icebreaker')
  }
  if (categoryTemplates.length === 0) {
    categoryTemplates = availableTemplates
  }
  
  const selectedTemplate = getRandomElement(categoryTemplates)
  const variables = generateVariables(sender, receiver, selectedTemplate)
  
  return fillTemplate(selectedTemplate.template, variables, opts.includeEmoji)
}

/**
 * Generate follow-up message
 */
export function generateFollowUpMessage(
  sender: User,
  receiver: User,
  conversationHistory: string[],
  options: Partial<MessageGenerationOptions> = {}
): string {
  const opts = { ...defaultOptions, ...options }
  const templates = opts.language === 'en' ? englishTemplates : arabicTemplates
  
  // Avoid repeating similar message types
  const usedCategories = new Set<string>()
  conversationHistory.forEach(msg => {
    if (msg.includes('طں') || msg.includes('?')) usedCategories.add('question')
    if (msg.includes('ط±ط§ط¦ط¹') || msg.includes('ط¬ظ…ظٹظ„') || msg.includes('amazing') || msg.includes('beautiful')) {
      usedCategories.add('compliment')
    }
  })
  
  // Prefer questions for engagement
  let preferredCategories = ['question', 'interest']
  if (usedCategories.has('question')) {
    preferredCategories = ['interest', 'compliment']
  }
  
  let availableTemplates = templates.filter(t => 
    preferredCategories.includes(t.category) && !usedCategories.has(t.category)
  )
  
  if (availableTemplates.length === 0) {
    availableTemplates = templates.filter(t => !usedCategories.has(t.category))
  }
  
  if (availableTemplates.length === 0) {
    availableTemplates = templates
  }
  
  const selectedTemplate = getRandomElement(availableTemplates)
  const variables = generateVariables(sender, receiver, selectedTemplate)
  
  return fillTemplate(selectedTemplate.template, variables, opts.includeEmoji)
}

/**
 * Generate time-appropriate greeting
 */
export function generateTimeBasedGreeting(language: 'ar' | 'en' = 'ar'): string {
  const timePeriod = getCurrentTimePeriod()
  const greetings = timeBasedGreetings[timePeriod]
  
  if (language === 'en') {
    const englishGreetings = greetings.filter(g => /^[A-Za-z]/.test(g))
    return getRandomElement(englishGreetings)
  } else {
    const arabicGreetings = greetings.filter(g => /^[^\x00-\x7F]/.test(g))
    return getRandomElement(arabicGreetings)
  }
}

/**
 * Generate message with specific intent
 */
export function generateMessageByIntent(
  sender: User,
  receiver: User,
  intent: 'ask_about_interest' | 'compliment' | 'suggest_meetup' | 'share_experience',
  options: Partial<MessageGenerationOptions> = {}
): string {
  const opts = { ...defaultOptions, ...options }
  const templates = opts.language === 'en' ? englishTemplates : arabicTemplates
  
  const categoryMap = {
    ask_about_interest: 'question',
    compliment: 'compliment', 
    suggest_meetup: 'location',
    share_experience: 'interest'
  }
  
  const category = categoryMap[intent] as MessageTemplate['category']
  const availableTemplates = templates.filter(t => t.category === category)
  
  if (availableTemplates.length === 0) {
    return generateConversationStarter(sender, receiver, options)
  }
  
  const selectedTemplate = getRandomElement(availableTemplates)
  const variables = generateVariables(sender, receiver, selectedTemplate)
  
  return fillTemplate(selectedTemplate.template, variables, opts.includeEmoji)
}

/**
 * Generate multiple message options for user to choose from
 */
export function generateMessageOptions(
  sender: User,
  receiver: User,
  count: number = 3,
  options: Partial<MessageGenerationOptions> = {}
): string[] {
  const messages: string[] = []
  const usedTemplates = new Set<string>()
  
  while (messages.length < count) {
    const message = generateConversationStarter(sender, receiver, options)
    if (!usedTemplates.has(message)) {
      messages.push(message)
      usedTemplates.add(message)
    }
    
    // Prevent infinite loop
    if (usedTemplates.size > 20) break
  }
  
  return messages
}