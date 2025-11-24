import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTranslation } from '../hooks/useTranslation'
import { Heart, Mail, Lock, Sparkles, ShieldCheck, MessageCircle } from 'lucide-react'

const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const { t, isRTL } = useTranslation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please enter email and password')
      return
    }

    setIsLoading(true)

    try {
      const { error: signInError } = await signIn(email, password)

      if (signInError) {
        setError(signInError.message || 'Failed to sign in')
        setIsLoading(false)
        return
      }

      // Success - user will be redirected by App.tsx based on auth state
    } catch (err) {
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
        {/* Logo and Title */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl"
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
            <Heart className="w-12 h-12 text-primary-500 fill-current" />
          </motion.div>

          <h1 className="text-4xl font-bold text-white mb-2">{t('welcomeToApp')}</h1>
          <p className="text-white/80 text-lg">{t('loginDescription')}</p>
        </motion.div>

        {/* Features */}
        <motion.div
          className="w-full max-w-sm mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-4 text-center">{t('whyNotOnlyLove')}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm">{t('smartMatching')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm">{t('safePlatform')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm">{t('instantMessaging')}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Login Form */}
        <motion.div
          className="w-full max-w-sm"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <form onSubmit={handleEmailLogin} className="space-y-6">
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
                {isLoading ? t('signingIn') : t('signIn')}
              </button>
            </form>

            {/* Create Account Link */}
            <div className="text-center mt-6">
              <p className="text-white/80 text-sm mb-1">
                {t('dontHaveAccount')}
              </p>
              <button
                onClick={() => navigate('/signup')}
                className="text-white font-semibold underline hover:text-white/80 transition-colors"
              >
                {t('createAccount')}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-center mt-4">
            <button
              onClick={() => navigate('/forgot-password')}
              className="text-white/60 text-sm underline hover:text-white/80 transition-colors"
            >
              {t('forgotPassword')}
            </button>
          </div>
        </motion.div>

        {/* Terms */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-white/60 text-sm max-w-xs arabic-text">
            بالتسجيل، أنت توافق على{' '}
            <button className="underline">شروط الخدمة</button> و{' '}
            <button className="underline">سياسة الخصوصية</button>
          </p>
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
            <p className="text-gray-700 font-medium arabic-text">جاري إنشاء حسابك...</p>
          </div>
        </motion.div>
      )}
      {/* Dev Tool: Seed DB & Check DB */}
      <div className="absolute top-4 right-4 z-50 flex gap-2">
        <button
          onClick={async (e) => {
            const btn = e.currentTarget
            btn.disabled = true
            btn.textContent = 'Checking...'
            try {
              const { supabase } = await import('../lib/supabase')
              const { count, error } = await supabase
                .from('users')
                .select('*', { count: 'exact', head: true })

              console.log('DB Check Result:', { count, error })

              if (error) {
                btn.textContent = 'Error'
                console.error('DB Check Error:', error)
              } else {
                btn.textContent = `Count: ${count}`
              }
            } catch (err) {
              console.error(err)
              btn.textContent = 'Error'
            } finally {
              setTimeout(() => {
                btn.textContent = 'Check DB'
                btn.disabled = false
              }, 5000)
            }
          }}
          className="bg-blue-800 text-white text-xs px-2 py-1 rounded opacity-50 hover:opacity-100 disabled:opacity-75"
        >
          Check DB
        </button>
        <button
          onClick={async (e) => {
            const btn = e.currentTarget
            btn.disabled = true
            btn.textContent = 'Seeding...'
            try {
              const { seedUsers } = await import('../utils/seedUsers')
              await seedUsers()
              btn.textContent = 'Done!'
              setTimeout(() => {
                btn.textContent = 'Seed DB'
                btn.disabled = false
              }, 3000)
            } catch (err) {
              console.error(err)
              btn.textContent = 'Error'
              btn.disabled = false
            }
          }}
          className="bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-50 hover:opacity-100 disabled:opacity-75"
        >
          Seed DB
        </button>
      </div>
    </div>
  )
}

export default LoginPage