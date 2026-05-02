// src/components/Login.tsx
import { useState } from "react"
import { supabase } from "../lib/supabase"
import { storage } from "~src/lib/storage"

export default function Login({ setView }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error,setError] = useState("")

  const handleLogin = async () => {
    const { error,data} = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      setError(error.message)
    } else {
       await storage.set("userId",data.user?.id)
      setView("dashboard")
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-bold">Login</h2>

      <input
        className="border p-2 rounded"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2 rounded"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <p className="text-red-500 font-bold">{error && error}</p>

      <button
        className="bg-black text-white p-2 rounded"
        onClick={handleLogin}>
        Login
      </button>

      <p
        className="text-sm cursor-pointer text-blue-500"
        onClick={() => setView("signup")}>
        Don't have an account? Sign up
      </p>
    </div>
  )
}