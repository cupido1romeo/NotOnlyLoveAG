import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppContext } from '../context/AppContext'
import { MessageCircle, Heart, Star } from 'lucide-react'

const MatchesPage: React.FC = () => {
  const { matches } = useAppContext()
  const [selectedMatch, setSelectedMatch] = useState(null)

  const formatDate = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`
    return date.toLocaleDateString()
  }

  if (matches.length === 0) {
    return (
      <div className="h-screen flex flex-col">
        {/* Header */}
        <div className="bg-white p-4 shadow-sm">
          <h1 className="text-2xl font-bold text-center text-gray-800">Matches</h1>
        </div>

        {/* Empty state */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <div className="text-6xl mb-4">ًں’•</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            No matches yet
          </h2>
          <p className="text-gray-600 mb-6">
            Start swiping to find people you like!
          </p>
          <button className="btn-primary">
            Start Swiping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm">
        <h1 className="text-2xl font-bold text-center text-gray-800">Matches</h1>
        <p className="text-center text-gray-600 text-sm mt-1">
          {matches.length} match{matches.length !== 1 ? 'es' : ''}
        </p>
      </div>

      {/* New Matches Section */}
      <div className="bg-white p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">New Matches</h3>
        <div className="flex space-x-3 overflow-x-auto pb-2">
          {matches.slice(0, 5).map((match) => (
            <motion.div
              key={match.id}
              className="flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative">
                <img
                  src={match.user.photos[0]}
                  alt={match.user.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-tinder-pink"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-tinder-pink rounded-full flex items-center justify-center">
                  <Heart className="w-3 h-3 text-white fill-current" />
                </div>
              </div>
              <p className="text-xs text-center mt-1 text-gray-600 truncate w-16">
                {match.user.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Messages</h3>
          
          {matches.map((match) => (
            <motion.div
              key={match.id}
              className="bg-white rounded-lg p-4 mb-3 shadow-sm border border-gray-100"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedMatch(match)}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img
                    src={match.user.photos[0]}
                    alt={match.user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {match.lastMessage && !match.lastMessage.read && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-tinder-pink rounded-full" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-gray-800">{match.user.name}</h4>
                    <span className="text-xs text-gray-500">
                      {formatDate(match.lastMessage?.sentAt || match.matchedAt)}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 truncate">
                    {match.lastMessage 
                      ? match.lastMessage.content 
                      : `You matched with ${match.user.name}`
                    }
                  </p>
                </div>

                <MessageCircle className="w-5 h-5 text-gray-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chat Modal (simplified) */}
      {selectedMatch && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-50 flex items-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedMatch(null)}
        >
          <motion.div
            className="bg-white w-full h-3/4 rounded-t-2xl p-6"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 500 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center space-x-3 mb-6">
              <img
                src={selectedMatch.user.photos[0]}
                alt={selectedMatch.user.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-lg font-semibold">{selectedMatch.user.name}</h3>
                <p className="text-sm text-gray-600">
                  Matched {formatDate(selectedMatch.matchedAt)}
                </p>
              </div>
            </div>

            <div className="flex-1 bg-gray-50 rounded-lg p-4 mb-4">
              <div className="text-center text-gray-500 text-sm mb-4">
                Say hello to your new match! ًں‘‹
              </div>
              
              {selectedMatch.lastMessage && (
                <div className="bg-white rounded-lg p-3 mb-4">
                  <p className="text-sm">{selectedMatch.lastMessage.content}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDate(selectedMatch.lastMessage.sentAt)}
                  </p>
                </div>
              )}
            </div>

            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-tinder-pink"
              />
              <button className="bg-tinder-pink text-white px-6 py-2 rounded-full font-semibold">
                Send
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default MatchesPage