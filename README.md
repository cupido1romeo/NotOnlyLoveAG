`````# NotOnlyLove - نوت أونلي لوف

A modern dating app for young Saudis built with React, TypeScript, Tailwind CSS, and Supabase. Features swipe gestures, matching, messaging, profile management with full Arabic/RTL support and Saudi cultural context.

## Features

- 🔥 **Swipe Interface**: Smooth swipe gestures with touch and mouse support
- 💕 **Smart Matching**: Like/pass system with match notifications  
- 💬 **Messaging**: Chat with your matches
- 👤 **Profile Management**: Complete profile with photos, bio, and interests
- 📱 **Mobile-First**: Responsive design optimized for mobile devices
- ✨ **Smooth Animations**: Framer Motion animations throughout
- 🎨 **Modern UI**: Beautiful gradient design inspired by Tinder
- 🔐 **Authentication**: Email/password signup and login with Supabase
- 🌍 **Bilingual**: Full Arabic and English support with RTL

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Backend**: Supabase (Authentication, Database, Storage)
- **Styling**: Tailwind CSS with custom Tinder-inspired theme
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for consistent iconography
- **Build Tool**: Vite for fast development and building
- **State Management**: React Context API
- **Routing**: React Router DOM

## Quick Start

### Prerequisites
- Node.js 16+ installed
- Supabase account (for backend services)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/NotOnlyLoveAG.git
   cd NotOnlyLoveAG
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Supabase**:
   - Create a `.env.local` file in the root directory
   - Add your Supabase credentials:
     ```
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

4. **Set up Supabase Storage**:
   - Go to Storage in Supabase Dashboard
   - Create a bucket named `user-photos`
   - Set it as **public**
   - Add policies:
     - Allow authenticated uploads: `(bucket_id = 'user-photos') AND (auth.role() = 'authenticated')`
     - Allow public read: `(bucket_id = 'user-photos')`

5. **Disable email confirmation** (for development):
   - Go to Authentication → Settings in Supabase
   - Disable "Enable email confirmations"

6. **Start development server**:
   ```bash
   npm run dev
   ```

7. **Build for production**:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── SwipeCard.tsx   # Swipeable profile cards
│   ├── ProfileCard.tsx # User profile display
│   ├── ActionButtons.tsx # Like/pass buttons
│   └── Navigation.tsx  # Bottom navigation
├── pages/              # Main application pages
│   ├── HomePage.tsx    # Swipe interface
│   ├── MatchesPage.tsx # Matches and messaging
│   ├── ProfilePage.tsx # User profile management
│   ├── LoginPage.tsx   # Email/password login
│   ├── SignupPage.tsx  # User registration
│   └── RegistrationPage.tsx # Multi-step onboarding
├── context/            # React context for state
│   ├── AppContext.tsx  # Global app state
│   └── AuthContext.tsx # Authentication state
├── hooks/              # Custom React hooks
│   ├── useSwipeGesture.ts # Swipe gesture handling
│   └── useTranslation.ts  # Bilingual translations
├── lib/                # External service integrations
│   ├── supabase.ts     # Supabase client config
│   └── database.ts     # Database query helpers
├── services/           # Business logic
│   └── registrationService.ts # User registration flow
├── types/              # TypeScript type definitions
│   └── User.ts         # User and app types
├── utils/              # Utility functions and data
│   └── mockData.ts     # Sample user data
├── i18n/               # Internationalization
│   └── translations.ts # Arabic/English translations
└── styles/             # CSS and styling
    └── index.css       # Global styles and Tailwind config
```

## User Flow

### New User
1. Visit `/signup` → Create account with email/password
2. Redirect to `/registration` → Complete 7-step profile:
   - Basic Info (name, age, gender, orientation)
   - Preferences (looking for, age range)
   - Location (city selection)
   - Interests (select from list)
   - Bio (personal description)
   - Photos (upload up to 6 photos)
3. Complete → Redirect to `/` (home page)
4. Start swiping and matching!

### Returning User
1. Visit `/login` → Sign in with email/password
2. Redirect to `/` (home page)
3. View profile at `/profile`
4. Logout via red icon in profile header

## Key Components

### Authentication
- **SignupPage**: Email/password registration with validation
- **LoginPage**: Email/password login with error handling
- **AuthContext**: Manages Supabase authentication state

### Registration Flow
- **RegistrationPage**: 7-step profile setup with progress indicator
- **RegistrationService**: Handles profile creation and photo uploads
- Photo compression before upload to Supabase Storage

### Swipe Interface
- **SwipeCard**: Touch/mouse gesture handling
- **ProfileCard**: User display with photos and info
- **ActionButtons**: Like, pass, super like, boost

### Profile Management
- **ProfilePage**: View/edit your profile
- Real-time data from Supabase
- Logout functionality

## Customization

### Colors
Custom Tinder-inspired palette in `tailwind.config.js`:
- `primary-500`: #FF6B6B (Coral red)
- `accent-500`: #4ECDC4 (Turquoise)
- `sand-500`: #F7DC6F (Soft yellow)

### Translations
Add new translation keys in `src/i18n/translations.ts`:
```typescript
export const translations = {
  en: { key: "English text" },
  ar: { key: "Arabic text" }
}
```

## Database Schema

### Tables
- `users`: User profiles
- `photos`: User photos
- `interests`: Available interests
- `user_interests`: User-interest relationships
- `matches`: User matches
- `messages`: Chat messages

### Storage
- `user-photos`: Bucket for profile photos (public)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari  
- Edge

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Environment Variables
Required in `.env.local`:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Test thoroughly
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Submit a pull request

## License

MIT License - feel free to use this code for your own projects!

---

Built with ❤️ using React, TypeScript, and Supabase.