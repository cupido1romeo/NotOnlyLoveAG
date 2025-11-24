import { userDb, photoDb, interestDb } from '../lib/database'
import { Gender, LookingForGender } from '../types/User'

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

const occupations = [
    { en: 'Software Engineer', ar: 'مهندس برمجيات' },
    { en: 'Doctor', ar: 'طبيب' },
    { en: 'Teacher', ar: 'معلم' },
    { en: 'Business Analyst', ar: 'محلل أعمال' },
    { en: 'Graphic Designer', ar: 'مصمم جرافيك' },
    { en: 'Marketing Specialist', ar: 'أخصائي تسويق' },
    { en: 'Architect', ar: 'مهندس معماري' },
    { en: 'Entrepreneur', ar: 'رائد أعمال' },
    { en: 'Pharmacist', ar: 'صيدلي' },
    { en: 'Accountant', ar: 'محاسب' },
    { en: 'HR Manager', ar: 'مدير موارد بشرية' },
    { en: 'Dentist', ar: 'طبيب أسنان' },
    { en: 'Lawyer', ar: 'محامي' },
    { en: 'Chef', ar: 'طاهي' },
    { en: 'Photographer', ar: 'مصور' }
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

const interestsList = [
    'Travel', 'Coffee', 'Art', 'Music', 'Movies', 'Reading', 'Cooking', 'Fitness', 'Technology', 'Fashion',
    'Photography', 'Gaming', 'Sports', 'Nature', 'History', 'Writing', 'Dancing', 'Yoga', 'Shopping', 'Cars'
]

// Unsplash collection IDs or keywords for profile photos
const malePhotoQueries = ['saudi man', 'arab man', 'middle eastern man', 'man portrait']
const femalePhotoQueries = ['saudi woman', 'arab woman', 'middle eastern woman', 'woman portrait hijab', 'woman portrait']

function getRandomElement<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)]
}

function getRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

// Generate a random UUID-like string (since we can't use crypto.randomUUID in all envs easily without polyfill)
function generateId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

export const seedUsers = async () => {
    console.log('Starting seed process...')

    // Ensure interests exist
    // For simplicity, we'll assume they might exist or we just use IDs if we had them. 
    // But here we'll just skip linking interests to keep it simple or we'd need to fetch/create them first.

    const users = []

    for (let i = 0; i < 50; i++) {
        const isMale = i < 25
        const gender: Gender = isMale ? 'man' : 'woman'
        const firstName = getRandomElement(isMale ? maleNames : femaleNames)
        const lastName = getRandomElement(lastNames)
        const occupation = getRandomElement(occupations)
        const bio = getRandomElement(bios)
        const location = getRandomElement(locations)

        // Add some randomness to coordinates to spread them out in the city
        const lat = location.lat + (Math.random() - 0.5) * 0.1
        const lng = location.lng + (Math.random() - 0.5) * 0.1

        const user = {
            id: generateId(),
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
            name: `${firstName} ${lastName}`,
            age: getRandomInt(22, 35),
            gender: gender,
            bio: `${bio.en}\n${bio.ar}`, // Bilingual bio
            location_lat: lat,
            location_lng: lng,
            city: location.city,
            country: location.country,
            looking_for_gender: isMale ? 'woman' : 'man' as LookingForGender,
            looking_for_age_min: 20,
            looking_for_age_max: 40,
            is_registration_complete: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        }

        try {
            console.log(`Creating user: ${user.name}`)
            const { data: createdUser, error } = await userDb.create(user)

            if (error) {
                console.error(`Failed to create user ${user.name}:`, error)
                continue
            }

            if (createdUser) {
                // Add 3 photos
                const photoQuery = isMale ? getRandomElement(malePhotoQueries) : getRandomElement(femalePhotoQueries)
                // Using Unsplash source URL for random images
                // Note: In a real app, you'd want persistent URLs. Source URL changes on refresh.
                // We'll use a trick with sig parameter to try and get different images

                for (let j = 0; j < 3; j++) {
                    const sig = Math.floor(Math.random() * 1000)
                    const photoUrl = `https://source.unsplash.com/random/400x600/?${photoQuery.replace(' ', ',')}&sig=${sig}`
                    // Since source.unsplash is deprecated/unreliable, let's use the ones from mockData if possible or generic placeholders
                    // Actually, let's use a reliable placeholder service or just the ones we had + variations

                    // Better approach: Use specific IDs if we had them, but for now we'll try to use a list of reliable URLs if possible.
                    // Fallback to a generic pattern for now as requested "real" photos might be hard to generate without an API key.
                    // We will use the ones from the mock data as a base and rotate them, or use a placeholder service that supports categories.

                    // Let's use a diverse set of hardcoded URLs for better reliability than random source
                    const photoUrlFinal = `https://images.unsplash.com/photo-${getPhotoId(isMale, j + i)}?w=400&h=600&fit=crop`

                    await photoDb.add(createdUser.id, photoUrlFinal, j === 0, j)
                }
            }
        } catch (err) {
            console.error('Error in seed loop:', err)
        }
    }

    console.log('Seed process completed!')
}

// Helper to get some real Unsplash IDs (mixed generic people)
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
