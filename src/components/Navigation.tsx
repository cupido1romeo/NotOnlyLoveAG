import React from 'react'
import { NavLink } from 'react-router-dom'
import { Flame, MessageCircle, User } from 'lucide-react'
import { useTranslation } from '../hooks/useTranslation'

const Navigation: React.FC = () => {
  const { t, isRTL } = useTranslation()
  
  return (
    <nav className={`absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="flex justify-around items-center">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
              isActive
                ? 'text-primary-500'
                : 'text-gray-400 hover:text-primary-500'
            }`
          }
        >
          <Flame className="w-6 h-6" />
          <span className="text-xs font-medium">{t('discover')}</span>
        </NavLink>

        <NavLink
          to="/matches"
          className={({ isActive }) =>
            `flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
              isActive
                ? 'text-primary-500'
                : 'text-gray-400 hover:text-primary-500'
            }`
          }
        >
          <MessageCircle className="w-6 h-6" />
          <span className="text-xs font-medium">{t('matches')}</span>
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
              isActive
                ? 'text-primary-500'
                : 'text-gray-400 hover:text-primary-500'
            }`
          }
        >
          <User className="w-6 h-6" />
          <span className="text-xs font-medium">{t('profile')}</span>
        </NavLink>
      </div>
    </nav>
  )
}

export default Navigation