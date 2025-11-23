# NotOnlyLove Database Setup

## Setup Instructions for Supabase

Execute these SQL files in order in your Supabase SQL Editor:

### 1. Create Tables
```sql
-- Copy and paste the content from: 01_create_tables.sql
```

### 2. Create Indexes  
```sql
-- Copy and paste the content from: 02_create_indexes.sql
```

### 3. Populate Initial Data
```sql
-- Copy and paste the content from: 03_populate_interests.sql
```

### 4. Enable Security
```sql
-- Copy and paste the content from: 04_row_level_security.sql
```

## Database Schema Overview

### Core Tables:
- **users** - User profiles with preferences and location
- **photos** - User photos with ordering
- **interests** - Predefined interests in Arabic/English
- **user_interests** - User-selected interests (many-to-many)
- **swipes** - User swipe actions (like/pass/super_like)
- **matches** - Mutual likes between users
- **messages** - Chat messages between matched users

### Key Features:
- âœ… Geolocation support for distance-based matching
- âœ… Multilingual interests (Arabic/English)
- âœ… Row Level Security for data privacy
- âœ… Optimized indexes for performance
- âœ… Real-time capabilities via Supabase
- âœ… Photo management with ordering
- âœ… Comprehensive matching algorithm support

### Authentication Integration:
- Uses Supabase Auth for user management
- RLS policies enforce data privacy
- UUID primary keys match auth.uid()

## Next Steps After Database Setup:

1. **Get your Supabase credentials**:
   - Project URL
   - Anon public key
   - Service role key (for admin operations)

2. **Environment variables to add**:
   ```env
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

3. **Install Supabase client**:
   ```bash
   npm install @supabase/supabase-js
   ```

4. **Ready for integration with React app!**