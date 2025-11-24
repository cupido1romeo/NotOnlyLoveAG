import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppContext } from '../context/AppContext'
import { useTranslation } from '../hooks/useTranslation'
import SwipeCard from '../components/SwipeCard'
import ActionButtons from '../components/ActionButtons'
import LanguageSwitcher from '../components/LanguageSwitcher'
import { Settings, Zap } from 'lucide-react'
import { User } from '../types/User'

const HomePage: React.FC = () => {
  const { potentialMatches, swipeUser, matches, isLoading } = useAppContext()
  const { t, isRTL } = useTranslation()
  const [showMatchModal, setShowMatchModal] = useState(false)
  const [newMatch, setNewMatch] = useState<User | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  const visibleCards = potentialMatches.slice(0, 3)

  const handleSwipe = (userId: string, action: 'like' | 'pass') => {
    if (isAnimating) return

    setIsAnimating(true)

    // Check if this will create a match (simplified logic)
    const wasMatch = action === 'like' && Math.random() < 0.3

    setTimeout(() => {
      swipeUser(userId, action)
      setIsAnimating(false)

      if (wasMatch) {
        const matchedUser = potentialMatches.find(u => u.id === userId)
        if (matchedUser) {
          setNewMatch(matchedUser)
          setShowMatchModal(true)
        }
      }
    }, 300)
  }

  const handlePass = () => {
    if (visibleCards.length > 0) {
      handleSwipe(visibleCards[0].id, 'pass')
    }
  }

  const handleLike = () => {
    if (visibleCards.length > 0) {
      handleSwipe(visibleCards[0].id, 'like')
    }
  }

  const closeMatchModal = () => {
    setShowMatchModal(false)
    setNewMatch(null)
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-tinder-pink"></div>
      </div>
    )
  }

  if (potentialMatches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen p-8 text-center">
        <div className="text-6xl mb-4">👀</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {t('noMoreProfiles')}
        </h2>
        <p className="text-gray-600 mb-6">
          {t('noMoreProfilesDesc')}
        </p>
        <button className="btn-primary" onClick={() => window.location.reload()}>
          {t('expandSearch')}
        </button>
      </div>
    )
  }

  return (
    <div className={`h-screen flex flex-col ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white shadow-sm">
        <button className="p-2 rounded-full hover:bg-gray-100">
          <Settings className="w-6 h-6 text-gray-600" />
        </button>

        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">ًں”¥</span>
          </div>
          <h1 className="text-xl font-bold text-gray-800">{t('discover')}</h1>
        </div>

        <div className="flex items-center space-x-2">
          <LanguageSwitcher />
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Zap className="w-6 h-6 text-purple-500" />
          </button>
        </div>
      </div>

      {/* Cards Stack */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="sync">
          {visibleCards.map((user, index) => (
            <SwipeCard
              key={user.id}
              user={user}
              index={index}
              onSwipeLeft={() => handleSwipe(user.id, 'pass')}
              onSwipeRight={() => handleSwipe(user.id, 'like')}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <ActionButtons
        onPass={handlePass}
        onLike={handleLike}
        disabled={isAnimating || visibleCards.length === 0}
      />

      {/* Match Modal */}
      <AnimatePresence>
        {showMatchModal && newMatch && (
          <motion.div
            className="fixed inset-0 bg-gradient-to-br from-tinder-pink via-tinder-orange to-tinder-red z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center text-white px-8"
              initial={{ scale: 0.5, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, y: 100 }}
              transition={{ type: "spring", damping: 15 }}
            >
              <motion.div
                className="text-8xl mb-6"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ duration: 0.6, repeat: 2 }}
              >
                💖
              </motion.div>

              <h2 className="text-4xl font-bold mb-4">{t('itsAMatch')}</h2>
              <p className="text-xl mb-8 opacity-90">
                {t('youAndUserLiked', { name: newMatch.name })}
              </p>

              <div className="flex space-x-4 justify-center mb-8">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white">
                  <img
                    src={matches[0]?.user?.photos[0] || '/placeholder-avatar.jpg'}
                    alt="You"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white">
                  <img
                    src={newMatch.photos[0]}
                    alt={newMatch.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex space-x-4 justify-center">
                <button
                  onClick={closeMatchModal}
                  className="bg-white/20 text-white px-6 py-3 rounded-full font-semibold backdrop-blur-sm"
                >
                  {t('continueGame')}
                </button>
                <button
                  onClick={closeMatchModal}
                  className="bg-white text-primary-500 px-6 py-3 rounded-full font-semibold"
                >
                  {t('sendMessage')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default HomePage