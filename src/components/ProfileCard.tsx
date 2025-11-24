import React, { useState } from 'react'
import { User } from '../types/User'
import { MapPin, Briefcase, GraduationCap } from 'lucide-react'

interface ProfileCardProps {
  user: User
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % user.photos.length)
  }

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + user.photos.length) % user.photos.length)
  }

  return (
    <div className="h-full bg-white rounded-2xl overflow-hidden card-shadow">
      {/* Photo section */}
      <div className="relative h-3/4">
        <img
          src={user.photos[currentPhotoIndex]}
          alt={user.name}
          className="w-full h-full object-cover"
        />

        {/* Photo navigation */}
        {user.photos.length > 1 && (
          <>
            <div
              className="absolute left-0 top-0 w-1/2 h-full z-10 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation()
                prevPhoto()
              }}
            />
            <div
              className="absolute right-0 top-0 w-1/2 h-full z-10 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation()
                nextPhoto()
              }}
            />

            {/* Photo indicators */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
              {user.photos.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${index === currentPhotoIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 gradient-overlay" />

        {/* Distance indicator */}
        {user.distance && (
          <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
            {user.distance} km away
          </div>
        )}
      </div>

      {/* Info section */}
      <div className="p-4 h-1/4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
            <span className="text-xl text-gray-600">{user.age}</span>
          </div>

          <div className="flex items-center text-gray-600 mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm">{typeof user.location === 'string' ? user.location : user.location?.city || user.location?.name || 'Unknown'}</span>
          </div>

          {user.occupation && (
            <div className="flex items-center text-gray-600 mb-1">
              <Briefcase className="w-4 h-4 mr-1" />
              <span className="text-sm">{user.occupation}</span>
            </div>
          )}

          {user.education && (
            <div className="flex items-center text-gray-600 mb-2">
              <GraduationCap className="w-4 h-4 mr-1" />
              <span className="text-sm">{user.education}</span>
            </div>
          )}
        </div>

        {/* Bio preview */}
        <p className="text-gray-700 text-sm leading-relaxed line-clamp-2">
          {user.bio}
        </p>

        {/* Interests */}
        {(user.interests?.length || 0) > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {user.interests?.slice(0, 3).map((interest, index) => (
              <span
                key={index}
                className="bg-tinder-pink/10 text-tinder-pink px-2 py-1 rounded-full text-xs font-medium"
              >
                {interest}
              </span>
            ))}
            {(user.interests?.length || 0) > 3 && (
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                +{(user.interests?.length || 0) - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProfileCard