import React from 'react'
import { motion } from 'framer-motion'
import { X, Heart, Star, RotateCcw } from 'lucide-react'

interface ActionButtonsProps {
  onPass: () => void
  onLike: () => void
  onSuperLike?: () => void
  onRewind?: () => void
  disabled?: boolean
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ 
  onPass, 
  onLike, 
  onSuperLike, 
  onRewind,
  disabled = false 
}) => {
  return (
    <div className="flex justify-center items-center space-x-6 py-6">
      {/* Rewind button */}
      {onRewind && (
        <motion.button
          className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shadow-lg disabled:opacity-50"
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.1 }}
          onClick={onRewind}
          disabled={disabled}
        >
          <RotateCcw className="w-5 h-5 text-gray-600" />
        </motion.button>
      )}

      {/* Pass button */}
      <motion.button
        className="w-14 h-14 bg-white border-2 border-red-400 rounded-full flex items-center justify-center shadow-lg disabled:opacity-50"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        onClick={onPass}
        disabled={disabled}
      >
        <X className="w-6 h-6 text-red-400" />
      </motion.button>

      {/* Super Like button */}
      {onSuperLike && (
        <motion.button
          className="w-12 h-12 bg-tinder-blue rounded-full flex items-center justify-center shadow-lg disabled:opacity-50"
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.1 }}
          onClick={onSuperLike}
          disabled={disabled}
        >
          <Star className="w-5 h-5 text-white fill-current" />
        </motion.button>
      )}

      {/* Like button */}
      <motion.button
        className="w-16 h-16 bg-gradient-to-r from-tinder-pink to-tinder-orange rounded-full flex items-center justify-center shadow-lg disabled:opacity-50"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        onClick={onLike}
        disabled={disabled}
      >
        <Heart className="w-7 h-7 text-white fill-current" />
      </motion.button>

      {/* Boost button placeholder */}
      <motion.button
        className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center shadow-lg disabled:opacity-50"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        disabled={disabled}
      >
        <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-purple-500 rounded-full" />
        </div>
      </motion.button>
    </div>
  )
}

export default ActionButtons