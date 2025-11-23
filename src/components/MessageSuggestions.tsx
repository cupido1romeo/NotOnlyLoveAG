import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { User } from '../types/User'
import { generateMessageOptions, generateMessageByIntent } from '../services/messageGenerator'
import { useAppContext } from '../context/AppContext'
import { MessageCircle, Lightbulb, Heart, MapPin, HelpCircle, Sparkles } from 'lucide-react'

interface MessageSuggestionsProps {
  recipient: User
  isOpen: boolean
  onClose: () => void
  onSelectMessage: (message: string) => void
}

const MessageSuggestions: React.FC<MessageSuggestionsProps> = ({
  recipient,
  isOpen,
  onClose,
  onSelectMessage
}) => {
  const { currentUser, language } = useAppContext()
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>('general')

  const generateSuggestions = async (intent?: 'ask_about_interest' | 'compliment' | 'suggest_meetup' | 'share_experience') => {
    if (!currentUser) return
    
    setIsGenerating(true)
    
    try {
      let newSuggestions: string[]
      
      if (intent) {
        // Generate specific intent-based messages
        newSuggestions = Array.from({ length: 3 }, () => 
          generateMessageByIntent(currentUser, recipient, intent, {
            language: language,
            tone: 'friendly',
            personalizeLevel: 'high'
          })
        )
      } else {
        // Generate general conversation starters
        newSuggestions = generateMessageOptions(currentUser, recipient, 4, {
          language: language,
          tone: 'friendly',
          personalizeLevel: 'high'
        })
      }
      
      setSuggestions([...new Set(newSuggestions)]) // Remove duplicates
    } catch (error) {
      console.error('Error generating suggestions:', error)
      setSuggestions(['ظ…ط±ط­ط¨ط§! ظƒظٹظپ ط­ط§ظ„ظƒطں', 'ط£طھط·ظ„ط¹ ظ„ظ„طھط­ط¯ط« ظ…ط¹ظƒ!', 'ظٹط³ط¹ط¯ظ†ظٹ ط§ظ„طھط¹ط±ظپ ط¹ظ„ظٹظƒ!'])
    }
    
    setIsGenerating(false)
  }

  React.useEffect(() => {
    if (isOpen && currentUser) {
      generateSuggestions()
    }
  }, [isOpen, currentUser, recipient])

  const categories = [
    { 
      id: 'general', 
      label: 'ط¹ط§ظ…', 
      icon: MessageCircle, 
      action: () => generateSuggestions()
    },
    { 
      id: 'interest', 
      label: 'ط§ظ„ط§ظ‡طھظ…ط§ظ…ط§طھ', 
      icon: Heart, 
      action: () => generateSuggestions('ask_about_interest')
    },
    { 
      id: 'compliment', 
      label: 'ظ…ط¬ط§ظ…ظ„ط©', 
      icon: Sparkles, 
      action: () => generateSuggestions('compliment')
    },
    { 
      id: 'meetup', 
      label: 'ظ„ظ‚ط§ط،', 
      icon: MapPin, 
      action: () => generateSuggestions('suggest_meetup')
    },
    { 
      id: 'question', 
      label: 'ط³ط¤ط§ظ„', 
      icon: HelpCircle, 
      action: () => generateSuggestions('share_experience')
    }
  ]

  const handleCategorySelect = (category: typeof categories[0]) => {
    setSelectedCategory(category.id)
    category.action()
  }

  const handleMessageSelect = (message: string) => {
    onSelectMessage(message)
    onClose()
  }

  if (!isOpen) return null

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white w-full sm:max-w-lg sm:rounded-2xl p-6 max-h-[80vh] overflow-y-auto"
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 500 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Lightbulb className="w-6 h-6 text-yellow-500 mr-2" />
            <h2 className="text-xl font-bold text-gray-900">ط§ظ‚طھط±ط§ط­ط§طھ ط§ظ„ط±ط³ط§ط¦ظ„</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl font-semibold"
          >
            أ—
          </button>
        </div>

        {/* Recipient Info */}
        <div className="flex items-center mb-6 p-3 bg-pink-50 rounded-lg">
          <img
            src={recipient.photos[0]}
            alt={recipient.name}
            className="w-12 h-12 rounded-full object-cover mr-3"
          />
          <div>
            <h3 className="font-semibold text-gray-900">{recipient.name}</h3>
            <p className="text-sm text-gray-600">
              {recipient.interests.slice(0, 2).join('طŒ ')}
              {recipient.interests.length > 2 && '...'}
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto mb-6 space-x-2 pb-2">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => handleCategorySelect(category)}
                className={`flex items-center px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {category.label}
              </button>
            )
          })}
        </div>

        {/* Loading State */}
        {isGenerating && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
            <span className="mr-3 text-gray-600">ط¬ط§ط±ظٹ ط¥ظ†ط´ط§ط، ط§ظ‚طھط±ط§ط­ط§طھ...</span>
          </div>
        )}

        {/* Message Suggestions */}
        {!isGenerating && suggestions.length > 0 && (
          <div className="space-y-3 mb-6">
            <h4 className="font-medium text-gray-900 mb-3">ط§ط®طھط± ط±ط³ط§ظ„ط©:</h4>
            {suggestions.map((suggestion, index) => (
              <motion.button
                key={index}
                onClick={() => handleMessageSelect(suggestion)}
                className="w-full text-right p-4 bg-gray-50 hover:bg-pink-50 rounded-lg border-2 border-transparent hover:border-pink-200 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <p className="text-gray-800 leading-relaxed">{suggestion}</p>
              </motion.button>
            ))}
          </div>
        )}

        {/* Refresh Button */}
        <div className="flex justify-center">
          <button
            onClick={() => generateSuggestions()}
            disabled={isGenerating}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-medium hover:from-pink-600 hover:to-rose-600 transition-all disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            ط§ظ‚طھط±ط§ط­ط§طھ ط¬ط¯ظٹط¯ط©
          </button>
        </div>

        {/* Tips */}
        <div className="mt-6 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700">
            ًں’، <strong>ظ†طµظٹط­ط©:</strong> ط§ظ„ط±ط³ط§ط¦ظ„ ط§ظ„ظ…ط®طµطµط© ط¨ظ†ط§ط،ظ‹ ط¹ظ„ظ‰ ط§ظ„ط§ظ‡طھظ…ط§ظ…ط§طھ ط§ظ„ظ…ط´طھط±ظƒط© طھط­طµظ„ ط¹ظ„ظ‰ ط±ط¯ظˆط¯ ط£ظپط¶ظ„!
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default MessageSuggestions