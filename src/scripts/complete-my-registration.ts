import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.VITE_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function completeUserRegistration() {
    const userId = '074f5914-eb63-463b-9312-77f18fe3c7cf' // Your user ID

    const userData = {
        id: userId,
        email: 'broekbastien@gmail.com',
        name: 'Bastien',
        age: 25,
        gender: 'man',
        bio: "I'm one of the developers of this platform",
        location_lat: null,
        location_lng: null,
        city: 'Tel Aviv',
        country: 'Israel',
        looking_for_gender: 'woman',
        looking_for_age_min: 20,
        looking_for_age_max: 35,
        is_registration_complete: true
    }

    console.log('Completing registration for user:', userId)

    const { data, error } = await supabase
        .from('users')
        .upsert(userData, { onConflict: 'id' })
        .select()

    if (error) {
        console.error('Error:', error)
        process.exit(1)
    }

    console.log('✅ Registration completed successfully!')
    console.log('User data:', data)
    process.exit(0)
}

completeUserRegistration()
