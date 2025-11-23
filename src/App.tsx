import { Routes, Route } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { useTranslation } from './hooks/useTranslation'
import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'
import MatchesPage from './pages/MatchesPage'
import ProfilePage from './pages/ProfilePage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import RegistrationPage from './pages/RegistrationPage'

function App() {
  const { user, profile, loading } = useAuth()
  const { isRTL } = useTranslation()

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-tinder-pink via-tinder-orange to-tinder-red flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-600 mt-4 text-center">Loading...</p>
        </div>
      </div>
    )
  }

  // Determine if user needs to complete registration
  const needsRegistration = user && (!profile || !profile.isRegistrationComplete)
  const isAuthenticated = user && profile && profile.isRegistrationComplete

  return (
    <div className="min-h-screen bg-gradient-to-br from-tinder-pink via-tinder-orange to-tinder-red">
      <div className={`max-w-md mx-auto bg-white min-h-screen relative overflow-hidden ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/registration" element={<RegistrationPage />} />
          <Route path="/" element={
            isAuthenticated ? <HomePage /> :
              needsRegistration ? <RegistrationPage /> :
                <LoginPage />
          } />
          <Route path="/matches" element={
            isAuthenticated ? <MatchesPage /> :
              needsRegistration ? <RegistrationPage /> :
                <LoginPage />
          } />
          <Route path="/profile" element={
            isAuthenticated ? <ProfilePage /> :
              needsRegistration ? <RegistrationPage /> :
                <LoginPage />
          } />
        </Routes>
        {isAuthenticated && <Navigation />}
      </div>
    </div>
  )
}

export default App