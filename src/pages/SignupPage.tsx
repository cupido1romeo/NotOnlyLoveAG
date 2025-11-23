import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Heart, Mail, Lock, ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTranslation } from '../hooks/useTranslation'

const SignupPage: React.FC = () => {
    const navigate = useNavigate()
    const { signUp } = useAuth()
    const { t, isRTL } = useTranslation()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        // Validation
        if (!email || !password || !confirmPassword) {
            setError('Please fill in all fields')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }

        setIsLoading(true)

        try {
            console.log('SignupPage: Attempting signup with email:', email)
            const response = await signUp(email, password)

            console.log('SignupPage: Signup response:', response)

            if (response.error) {
                console.error('SignupPage: Signup error:', response.error)
                setError(response.error.message || 'Failed to create account')
                setIsLoading(false)
                return
            }

            // Supabase signUp now returns session in response for auto-confirmed users
            // Since email confirmation is disabled, we should have a session
            console.log('SignupPage: Signup successful, redirecting...')
            setTimeout(() => {
                navigate('/registration')
            }, 500)
        } catch (err) {
            console.error('SignupPage: Unexpected error:', err)
            setError('An unexpected error occurred')
            setIsLoading(false)
        }
    }

    return (
        <div className={`min-h-screen bg-gradient-to-br from-primary-500 via-accent-500 to-sand-500 flex flex-col ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
            {/* Background Pattern */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full"></div>
                <div className="absolute top-40 right-20 w-16 h-16 bg-white/10 rounded-full"></div>
                <div className="absolute bottom-40 left-20 w-12 h-12 bg-white/10 rounded-full"></div>
                <div className="absolute bottom-20 right-10 w-24 h-24 bg-white/10 rounded-full"></div>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center px-8 relative z-10">
                {/* Back Button */}
                <div className="w-full max-w-md mb-4">
                    <button
                        onClick={() => navigate('/login')}
                        className="flex items-center text-white/80 hover:text-white transition-colors"
                    >
                        <ArrowLeft className={`w-5 h-5 ${isRTL ? 'ml-2 rotate-180' : 'mr-2'}`} />
                        <span>{t('back')}</span>
                    </button>
                </div>

                {/* Logo and Title */}
                <motion.div
                    className="text-center mb-8"
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl"
                        animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatType: "reverse"
                        }}
                    >
                        <Heart className="w-10 h-10 text-primary-500 fill-current" />
                    </motion.div>

                    <h1 className="text-3xl font-bold text-white mb-2">{t('signupTitle')}</h1>
                    <p className="text-white/80">{t('signupDescription')}</p>
                </motion.div>

                {/* Signup Form */}
                <motion.div
                    className="w-full max-w-md"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Email Input */}
                            <div>
                                <label className="block text-white text-sm font-medium mb-2">
                                    {t('emailAddress')}
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-white/90 border-none rounded-xl py-3 pl-12 pr-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                                        placeholder="example@email.com"
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div>
                                <label className="block text-white text-sm font-medium mb-2">
                                    {t('password')}
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-white/90 border-none rounded-xl py-3 pl-12 pr-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                                        placeholder="••••••••"
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            {/* Confirm Password Input */}
                            <div>
                                <label className="block text-white text-sm font-medium mb-2">
                                    {t('confirmPassword')}
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full bg-white/90 border-none rounded-xl py-3 pl-12 pr-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                                        placeholder="••••••••"
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            {/* Error Message */}
                            {error && (
                                <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-3">
                                    <p className="text-white text-sm text-center">{error}</p>
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-white text-gray-800 font-semibold py-4 px-6 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:transform-none"
                            >
                                {isLoading ? t('signingUp') : t('createAccount')}
                            </button>
                        </form>

                        {/* Login Link */}
                        <div className="text-center mt-6">
                            <p className="text-white/80 text-sm mb-1">
                                {t('alreadyHaveAccount')}
                            </p>
                            <button
                                onClick={() => navigate('/login')}
                                className="text-white font-semibold underline hover:text-white/80 transition-colors"
                            >
                                {t('signIn')}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Loading Overlay */}
            {isLoading && (
                <motion.div
                    className="absolute inset-0 bg-black/50 flex items-center justify-center z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <div className="bg-white rounded-2xl p-8 flex flex-col items-center space-y-4">
                        <motion.div
                            className="w-12 h-12 border-4 border-tinder-pink border-t-transparent rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <p className="text-gray-700 font-medium">{t('signingUp')}</p>
                    </div>
                </motion.div>
            )}
        </div>
    )
}

export default SignupPage
