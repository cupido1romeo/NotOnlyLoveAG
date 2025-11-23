import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'
import { Location } from '../../types/User'
import { useTranslation } from '../../hooks/useTranslation'

interface LocationStepProps {
    data: Partial<Location>
    onUpdate: (data: Partial<Location>) => void
    errors: string[]
}

const LocationStep: React.FC<LocationStepProps> = ({ data, onUpdate, errors }) => {
    const { t, isRTL } = useTranslation()
    const [locationName, setLocationName] = useState(data.name || '')
    const [isLoadingLocation, setIsLoadingLocation] = useState(false)

    // Debounce update to parent
    useEffect(() => {
        const timer = setTimeout(() => {
            if (locationName !== data.name) {
                onUpdate({ ...data, name: locationName })
            }
        }, 500)

        return () => clearTimeout(timer)
    }, [locationName, onUpdate, data])

    const handleUseCurrentLocation = () => {
        setIsLoadingLocation(true)

        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords

                    // In a real app, we would reverse geocode here
                    // For now, we'll just set the coordinates and a placeholder name
                    // or simulate a reverse geocode for demo purposes

                    // Simulating API delay
                    await new Promise(resolve => setTimeout(resolve, 1000))

                    const mockCity = 'Riyadh'
                    const mockCountry = 'Saudi Arabia'
                    const formattedLocation = `${mockCity}, ${mockCountry}`

                    setLocationName(formattedLocation)
                    onUpdate({
                        name: formattedLocation,
                        coordinates: { lat: latitude, lng: longitude },
                        city: mockCity,
                        country: mockCountry
                    })

                    setIsLoadingLocation(false)
                },
                (error) => {
                    console.error('Error getting location:', error)
                    setIsLoadingLocation(false)
                    // Could show an error message here
                }
            )
        } else {
            setIsLoadingLocation(false)
            alert('Geolocation is not supported by your browser')
        }
    }

    return (
        <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            dir={isRTL ? 'rtl' : 'ltr'}
        >
            {/* Header */}
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {t('whereAreYou')}
                </h2>
                <p className="text-gray-600">
                    {t('locationDescription')}
                </p>
            </div>

            {/* Location Input */}
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        {t('searchLocation')}
                    </label>
                    <div className="relative">
                        <input
                            type="text"
                            value={locationName}
                            onChange={(e) => setLocationName(e.target.value)}
                            placeholder={t('searchLocation')}
                            className={`
                w-full p-4 pl-12 border-2 rounded-xl transition-all outline-none
                ${errors.length > 0 ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-primary-500'}
                ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'}
              `}
                        />
                        <MapPin className={`absolute top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 ${isRTL ? 'right-4' : 'left-4'}`} />
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">{t('or')}</span>
                    </div>
                </div>

                <button
                    onClick={handleUseCurrentLocation}
                    disabled={isLoadingLocation}
                    className="w-full p-4 border-2 border-primary-100 bg-primary-50 text-primary-700 rounded-xl flex items-center justify-center space-x-2 hover:bg-primary-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoadingLocation ? (
                        <div className="w-5 h-5 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <>
                            <Navigation className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                            <span className="font-medium">{t('useCurrentLocation')}</span>
                        </>
                    )}
                </button>
            </div>

            {/* Error Messages */}
            {errors.length > 0 && (
                <motion.div
                    className="bg-red-50 border border-red-200 rounded-lg p-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    {errors.map((error, index) => (
                        <p key={index} className="text-red-600 text-sm">{error}</p>
                    ))}
                </motion.div>
            )}
        </motion.div>
    )
}

export default LocationStep
