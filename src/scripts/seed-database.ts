import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import { Gender, LookingForGender } from '../types/User'

// Load environment variables
dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Missing Supabase credentials!')
    console.error('Make sure VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in .env.local')
    process.exit(1)
}

// Create Supabase client with service role (bypasses RLS)
const supabase = createClient(supabaseUrl, supabaseServiceKey)

// Seed data
const maleNames = [
    'Mohammed', 'Ahmed', 'Fahad', 'Abdullah', 'Saud', 'Khalid', 'Omar', 'Yousef', 'Ibrahim', 'Ali',
    'Hassan', 'Hussein', 'Sultan', 'Nawaf', 'Turki', 'Faisal', 'Majed', 'Sami', 'Yasser', 'Hamad',
    'Abdulrahman', 'Saleh', 'Bandar', 'Rakan', 'Talal'
]

const femaleNames = [
    'Noura', 'Sarah', 'Reem', 'Maha', 'Lina', 'Haya', 'Fatima', 'Aisha', 'Layla', 'Amal',
    'Hanan', 'Mona', 'Deema', 'Rana', 'Huda', 'Joud', 'Lama', 'Ghadeer', 'Wafa', 'Manal',
    'Shatha', 'Rawan', 'Areej', 'Dalal', 'Mashael'
]

const lastNames = [
    'Al-Saud', 'Al-Otaibi', 'Al-Qahtani', 'Al-Harbi', 'Al-Zahrani', 'Al-Ghamdi', 'Al-Dossari', 'Al-Mutairi',
    'Al-Shehri', 'Al-Subaie', 'Al-Anazi', 'Al-Khaldi', 'Al-Shammeri', 'Al-Ajmi', 'Al-Ruwaili', 'Al-Bishi',
    'Al-Amri', 'Al-Kibsi', 'Al-Fayez', 'Al-Jasser', 'Al-Rajhi', 'Al-Turki', 'Al-Sudairi', 'Al-Sheikh', 'Al-Malki'
]

const bios = [
    { en: 'Love traveling and exploring new cultures.', ar: 'أحب السفر واستكشاف ثقافات جديدة.' },
    { en: 'Coffee addict ☕ looking for someone to share a cup with.', ar: 'مدمن قهوة ☕ أبحث عن شخص أشاركه كوباً.' },
    { en: 'Passionate about art and design.', ar: 'شغوف بالفن والتصميم.' },
    { en: 'Fitness enthusiast 💪. Health is wealth.', ar: 'محبي اللياقة البدنية 💪. الصحة هي الثروة.' },
    { en: 'Looking for a serious relationship.', ar: 'أبحث عن علاقة جدية.' },
    { en: 'Enjoy reading and quiet evenings.', ar: 'أستمتع بالقراءة والأمسيات الهادئة.' },
    { en: 'Foodie 🍔. Let\'s try new restaurants!', ar: 'محبي الطعام 🍔. دعنا نجرب مطاعم جديدة!' },
    { en: 'Tech geek 💻. Always learning something new.', ar: 'مهووس بالتقنية 💻. أتعلم دائماً شيئاً جديداً.' },
    { en: 'Nature lover 🌿. Hiking and camping are my hobbies.', ar: 'محب للطبيعة 🌿. المشي لمسافات طويلة والتخييم هي هواياتي.' },
    { en: 'Family oriented. Looking for my partner in crime.', ar: 'مهتم بالعائلة. أبحث عن شريكي.' }
]

const locations = [
    { city: 'Riyadh', country: 'Saudi Arabia', lat: 24.7136, lng: 46.6753 },
    { city: 'Jeddah', country: 'Saudi Arabia', lat: 21.5433, lng: 39.1728 }
]

function getRandomElement<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)]
}

function getRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

function generateId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function getPhotoId(isMale: boolean, index: number): string {
    const maleIds = [
        '1507003211169-0a1dd7228f2d', '1472099645785-5658abf4ff4e', '1500648767791-00dcc994a43e', '1506794778202-cad84cf45f1d',
        '1519345182560-3f2917c472ef', '1463453091185-61582044d556', '1492562080023-ab3db95bfbce', '1504257432398-2813d920f793',
        '1531427186611-ecfd6d936c79', '1480429370139-e0132c086e2a', '1492446845049-9c50cc313f00', '1506794778202-cad84cf45f1d'
    ]
    const femaleIds = [
        '1544005313-94ddf0286df2', '1548142813-c348350df52b', '1438761681033-6461ffad8d80', '1489424731084-a5d8b219a5bb',
        '1517841905240-472988babdf9', '1534528741775-53994a69daeb', '1529626455594-4ff0802cfb7e', '1494790108377-be9c29b29330',
        '1524504388940-b1c1722653e1', '1517365830460-955ce3ccd263', '1520813792240-56fc4a3765a7', '1529626455594-4ff0802cfb7e'
    ]

    const list = isMale ? maleIds : femaleIds
    return list[index % list.length]
}

async function seedDatabase() {
    console.log('🌱 Starting seed process...')
    console.log('Using service role - RLS will be bypassed')

    let successCount = 0
    let failCount = 0

    for (let i = 0; i < 50; i++) {
        const isMale = i < 25
        const gender: Gender = isMale ? 'man' : 'woman'
        const firstName = getRandomElement(isMale ? maleNames : femaleNames)
        const lastName = getRandomElement(lastNames)
        const bio = getRandomElement(bios)
        const location = getRandomElement(locations)

        // Add some randomness to coordinates
        const lat = location.lat + (Math.random() - 0.5) * 0.1
        const lng = location.lng + (Math.random() - 0.5) * 0.1

        const userId = generateId()

        const user = {
            id: userId,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
            name: `${firstName} ${lastName}`,
            age: getRandomInt(22, 35),
            gender: gender,
            bio: `${bio.en}\n${bio.ar}`,
            location_lat: lat,
            location_lng: lng,
            city: location.city,
            country: location.country,
            looking_for_gender: (isMale ? 'woman' : 'man') as LookingForGender,
            looking_for_age_min: 20,
            looking_for_age_max: 40,
            is_registration_complete: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        }

        try {
            console.log(`Creating user ${i + 1}/50: ${user.name}`)

            const { data: createdUser, error } = await supabase
                .from('users')
                .insert(user)
                .select()
                .single()

            if (error) {
                console.error(`❌ Failed to create user ${user.name}:`, error.message)
                failCount++
                continue
            }

            if (createdUser) {
                // Add 3 photos for each user
                for (let j = 0; j < 3; j++) {
                    const photoUrl = `https://images.unsplash.com/photo-${getPhotoId(isMale, j + i)}?w=400&h=600&fit=crop`

                    const { error: photoError } = await supabase
                        .from('photos')
                        .insert({
                            user_id: createdUser.id,
                            photo_url: photoUrl,
                            is_primary: j === 0,
                            display_order: j,
                            uploaded_at: new Date().toISOString()
                        })

                    if (photoError) {
                        console.error(`  ⚠️  Failed to add photo ${j + 1}:`, photoError.message)
                    }
                }

                successCount++
                console.log(`✅ Successfully created ${user.name} with 3 photos`)
            }
        } catch (err) {
            console.error('❌ Error in seed loop:', err)
            failCount++
        }
    }

    console.log('\n✨ Seed process completed!')
    console.log(`✅ Successfully created: ${successCount} users`)
    console.log(`❌ Failed: ${failCount} users`)
}

// Run the seed
seedDatabase()
    .then(() => {
        console.log('\n🎉 All done!')
        process.exit(0)
    })
    .catch((error) => {
        console.error('\n💥 Seed failed:', error)
        process.exit(1)
    })
