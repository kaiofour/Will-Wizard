// "use client"

// import { useState } from "react"
// import { supabase } from "@/lib/supabaseClient"
// import { useAuth } from "@/context/AuthContext"

// export default function AuthForm() {
//   const { setUser, setSession } = useAuth() // context setters
//   const [email, setEmail] = useState("admin@test.com") // pre-fill for testing
//   const [password, setPassword] = useState("Password123!")
//   const [error, setError] = useState<string | null>(null)
//   const [loading, setLoading] = useState(false)

//   const handleLogin = async () => {
//     setLoading(true)
//     setError(null)

//     try {
//       const { data, error } = await supabase.auth.signInWithPassword({
//         email,
//         password,
//       })

//       if (error) {
//         setError(error.message)
//       } else if (data.session?.user) {
//         // Update context so /will/page.tsx knows the user is logged in
//         setUser(data.session.user)
//         setSession(data.session)
//       } else {
//         setError("Login failed. No session returned.")
//       }
//     } catch (err: any) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="max-w-md mx-auto p-6 bg-white rounded shadow space-y-4">
//       <h2 className="text-2xl font-semibold text-center">Sign In</h2>
//       <input
//         type="email"
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         className="w-full border rounded p-2"
//       />
//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         className="w-full border rounded p-2"
//       />
//       {error && <p className="text-red-500">{error}</p>}
//       <button
//         onClick={handleLogin}
//         className="bg-blue-600 text-white px-4 py-2 rounded w-full"
//         disabled={loading}
//       >
//         {loading ? "Processing..." : "Login"}
//       </button>
//     </div>
//   )
// }
