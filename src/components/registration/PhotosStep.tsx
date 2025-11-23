import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, Loader2 } from 'lucide-react'
import { PhotoUpload } from '../../types/Registration'
import { useTranslation } from '../../hooks/useTranslation'
import { compressImage } from '../../utils/imageUtils'

interface PhotosStepProps {
    data: PhotoUpload[]
    onUpdate: (photos: PhotoUpload[]) => void
    errors: string[]
}

const PhotosStep: React.FC<PhotosStepProps> = ({ data = [], onUpdate, errors }) => {
    const { t, isRTL } = useTranslation()
    const [isCompressing, setIsCompressing] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const files = Array.from(e.target.files)
            const remainingSlots = 6 - data.length
            const filesToProcess = files.slice(0, remainingSlots)

            if (filesToProcess.length === 0) return

            setIsCompressing(true)

            try {
                const processedPhotos: PhotoUpload[] = []

                for (const file of filesToProcess) {
                    // Compress image
                    const compressedFile = await compressImage(file)

                    // Create preview URL
                    const preview = URL.createObjectURL(compressedFile)

                    processedPhotos.push({
                        file: compressedFile,
                        preview,
                        id: `photo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
                    })
                }

                onUpdate([...data, ...processedPhotos])
            } catch (error) {
                console.error('Error processing photos:', error)
                // Could add a toast notification here
            } finally {
                setIsCompressing(false)
                if (fileInputRef.current) {
                    fileInputRef.current.value = ''
                }
            }
        }
    }

    const removePhoto = (id: string) => {
        const photoToRemove = data.find(p => p.id === id)
        if (photoToRemove) {
            URL.revokeObjectURL(photoToRemove.preview)
            onUpdate(data.filter(p => p.id !== id))
        }
    }

    const triggerFileInput = () => {
        fileInputRef.current?.click()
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
                    {t('addPhotos')}
                </h2>
                <p className="text-gray-600">
                    {t('photosDescription')}
                </p>
            </div>

            {/* Photos Grid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <AnimatePresence>
                    {data.map((photo, index) => (
                        <motion.div
                            key={photo.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-sm group"
                        >
                            <img
                                src={photo.preview}
                                alt={`User photo ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                            <button
                                onClick={() => removePhoto(photo.id)}
                                className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all"
                            >
                                <X className="w-4 h-4" />
                            </button>
                            {index === 0 && (
                                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs py-1 text-center backdrop-blur-sm">
                                    {t('profile')}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Add Photo Button */}
                {data.length < 6 && (
                    <motion.button
                        onClick={triggerFileInput}
                        disabled={isCompressing}
                        className={`
              relative aspect-[3/4] rounded-xl border-2 border-dashed border-gray-300
              flex flex-col items-center justify-center space-y-2
              hover:border-primary-500 hover:bg-primary-50 transition-all
              ${isCompressing ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}
            `}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        {isCompressing ? (
                            <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
                        ) : (
                            <>
                                <div className="p-3 bg-primary-100 text-primary-600 rounded-full">
                                    <Upload className="w-6 h-6" />
                                </div>
                                <span className="text-xs font-medium text-gray-600">
                                    {t('addPhotos')}
                                </span>
                            </>
                        )}
                    </motion.button>
                )}
            </div>

            {/* Hidden File Input */}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                multiple
                className="hidden"
            />

            {/* Helper Text */}
            <div className="text-center text-sm text-gray-500">
                <p>{t('dragAndDrop')} <span className="text-primary-600 font-medium cursor-pointer" onClick={triggerFileInput}>{t('clickToUpload')}</span></p>
                <p className="mt-1 text-xs text-gray-400">
                    {t('minimum')} 1, {t('maximum')} 6
                </p>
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

export default PhotosStep
