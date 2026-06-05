// import { createClient } from '@supabase/supabase-js'
// const supabase = createClient(process.env.VITE_SUPABASE_URL!, process.env.VITE_SUPABASE_PUBLISHABLE_KEY!)

import { createClient } from '@/lib/supabase/client'
const supabase = createClient();

export default function Auth() {

    async function login(provider: "github" | "google") {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: provider
        })

        if (error) {
            console.log("Error logging in:", error)
            // alert("Login failed: " + error.message)
        } else {
            console.log("Login successful:", data)
            // alert("Login successful!")
        }
    }
    // console.log("Supabase client:", supabase)
    return <div>
        <button onClick={() => login("google")}> Login with Google </button>
        <button onClick={() => login("github")}> Login with GitHub </button>
    </div>
}