import React from 'react'
import { motion } from 'framer-motion'
import { User } from '../types/User'
import { useSwipeGesture } from '../hooks/useSwipeGesture'
import ProfileCard from './ProfileCard'

interface SwipeCardProps {
  user: User
  onSwipeLeft: () => void
  onSwipeRight: () => void
  index: number
}

const SwipeCard: React.FC<SwipeCardProps> = ({ user, onSwipeLeft, onSwipeRight, index }) => {
  const { isDragging, getCardStyle, getOpacity, handlers } = useSwipeGesture({
    onSwipeLeft,
    onSwipeRight,
    threshold: 150
  })

  return (
    <motion.div
      className={`absolute inset-4 swipe-card ${isDragging ? 'z-30' : ''}`}
      style={{
        zIndex: 10 - index,
        ...getCardStyle(),
        opacity: getOpacity()
      }}
      initial={{ scale: 0.95 - index * 0.02 }}
      animate={{ scale: index === 0 ? 1 : 0.95 - index * 0.02 }}
      whileHover={{ scale: index === 0 ? 1.02 : 0.95 - index * 0.02 }}
      {...handlers}
    >
      <div className="relative h-full">
        <ProfileCard user={user} />
        
        {/* Swipe indicators */}
        {isDragging && (
          <>
            <div 
              className="absolute top-20 right-8 bg-green-500 text-white px-4 py-2 rounded-lg font-bold text-lg transform rotate-12 opacity-70"
              style={{ 
                opacity: Math.max(0, Math.min(1, getOpacity() + 0.3))
              }}
            >
              LIKE
            </div>
            <div 
              className="absolute top-20 left-8 bg-red-500 text-white px-4 py-2 rounded-lg font-bold text-lg transform -rotate-12 opacity-70"
              style={{ 
                opacity: Math.max(0, Math.min(1, 1 - getOpacity() + 0.3))
              }}
            >
              PASS
            </div>
          </>
        )}
      </div>
    </motion.div>
  )
}

export default SwipeCard