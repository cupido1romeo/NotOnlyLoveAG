import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Settings, Edit3, MapPin, Briefcase, GraduationCap, Camera, Plus, LogOut } from 'lucide-react'

const ProfilePage: React.FC = () => {
  const navigate = useNavigate()
  const { profile, user, signOut } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [editedProfile, setEditedProfile] = useState(profile)

  if (!profile || !user) return null

  const handleSave = () => {
    // In a real app, this would update the user profile
    setIsEditing(false)
  }

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Profile</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <Edit3 className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={handleLogout}
            className="p-2 rounded-full hover:bg-red-50"
            title="Log Out"
          >
            <LogOut className="w-5 h-5 text-red-500" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Photo Section */}
        <div className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Photos</h2>
            {isEditing && (
              <button className="text-tinder-pink font-medium">Add Photo</button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {profile.photos.map((photo: string, index: number) => (
              <motion.div
                key={index}
                className="aspect-square rounded-lg overflow-hidden relative"
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={photo}
                  alt={`Photo ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {isEditing && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <button className="text-white">
                      <Camera className="w-6 h-6" />
                    </button>
                  </div>
                )}
                {index === 0 && (
                  <div className="absolute top-2 left-2 bg-tinder-pink text-white px-2 py-1 rounded text-xs font-medium">
                    Main
                  </div>
                )}
              </motion.div>
            ))}

            {isEditing && profile.photos.length < 6 && (
              <motion.div
                className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
              >
                <Plus className="w-8 h-8 text-gray-400" />
              </motion.div>
            )}
          </div>
        </div>

        {/* Basic Info */}
        <div className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">About Me</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Name</span>
              <span className="font-medium">{profile.name}, {profile.age}</span>
            </div>

            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600 flex-1">Location</span>
              <span className="font-medium">{typeof profile.location === 'string' ? profile.location : profile.location?.city || profile.location?.name || 'Unknown'}</span>
            </div>

            {profile.occupation && (
              <div className="flex items-center space-x-2">
                <Briefcase className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600 flex-1">Work</span>
                <span className="font-medium">{profile.occupation}</span>
              </div>
            )}

            {profile.education && (
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600 flex-1">Education</span>
                <span className="font-medium">{profile.education}</span>
              </div>
            )}
          </div>
        </div>

        {/* Bio */}
        <div className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Bio</h2>
            {isEditing && (
              <button className="text-tinder-pink font-medium">Edit</button>
            )}
          </div>

          {isEditing ? (
            <textarea
              value={editedProfile?.bio || ''}
              onChange={(e) => setEditedProfile((prev: any) => prev ? { ...prev, bio: e.target.value } : null)}
              className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-tinder-pink"
              rows={4}
              placeholder="Tell people about yourself..."
            />
          ) : (
            <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
          )}
        </div>

        {/* Interests */}
        <div className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Interests</h2>
            {isEditing && (
              <button className="text-tinder-pink font-medium">Edit</button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {profile.interests.map((interest: string, index: number) => (
              <span
                key={index}
                className="bg-tinder-pink/10 text-tinder-pink px-3 py-2 rounded-full text-sm font-medium"
              >
                {interest}
              </span>
            ))}
            {isEditing && (
              <button className="border-2 border-dashed border-gray-300 px-3 py-2 rounded-full text-sm text-gray-500 flex items-center space-x-1">
                <Plus className="w-4 h-4" />
                <span>Add Interest</span>
              </button>
            )}
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Settings</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Discovery</span>
              <button className="text-tinder-pink font-medium">Manage</button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-700">Notifications</span>
              <button className="text-tinder-pink font-medium">Settings</button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-700">Privacy</span>
              <button className="text-tinder-pink font-medium">Manage</button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-700">Safety</span>
              <button className="text-tinder-pink font-medium">Center</button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mb-8">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="w-full btn-primary"
              >
                Save Changes
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="w-full btn-secondary"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-2 py-3 text-red-500 font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>Log Out</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProfilePage