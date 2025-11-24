
import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

// Load environment variables from .env.local
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const envPath = path.resolve(__dirname, '../../.env.local')

console.log(`Loading env from: ${envPath}`)

if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath })
} else {
    console.error('Error: .env.local file not found!')
    process.exit(1)
}

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY

console.log('--- Supabase Connection Diagnostics ---')
console.log(`URL: ${supabaseUrl ? supabaseUrl.replace(/^(https?:\/\/)([^.]+)(.*)$/, '$1*****$3') : 'NOT SET'}`)
console.log(`Key: ${supabaseKey ? 'SET (Starts with ' + supabaseKey.substring(0, 5) + '...)' : 'NOT SET'}`)

if (!supabaseUrl || !supabaseKey) {
    console.error('Error: Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY')
    process.exit(1)
}

async function testConnection() {
    console.log('\n1. Testing URL Reachability...')
    try {
        const response = await fetch(`${supabaseUrl}/auth/v1/health`)
        console.log(`Status: ${response.status} ${response.statusText}`)
        if (!response.ok) {
            console.error('Reachability check failed!')
            const text = await response.text()
            console.error('Response:', text)
        } else {
            console.log('Reachability check passed!')
        }
    } catch (error) {
        console.error('Error fetching URL:', error)
    }

    console.log('\n2. Testing Supabase Client Query...')
    const supabase = createClient(supabaseUrl!, supabaseKey!)

    const start = Date.now()
    try {
        // Try to fetch a single user or just check health via a simple query
        // We'll try to select from 'users' table, limiting to 0 just to check connection/auth
        const { error, count } = await supabase
            .from('users')
            .select('*', { count: 'exact', head: true })

        const duration = Date.now() - start
        console.log(`Duration: ${duration}ms`)

        if (error) {
            console.error('Supabase Query Error:', error)
        } else {
            console.log('Supabase Query Success!')
            console.log(`Row count in 'users' table: ${count}`)
        }
    } catch (err) {
        console.error('Client Exception:', err)
    }
}

testConnection()
