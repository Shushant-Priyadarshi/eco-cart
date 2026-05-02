// src/components/Signup.tsx
import { useState } from "react"
import { supabase } from "../lib/supabase"

export default function Signup({ setView }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [response, setResponse] = useState("")

  const handleSignup = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password
    })

    if (error) {
      setError(error.message)
    } else {
      setResponse("Check your email for confirmation")
      setView("login")
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-bold">Sign Up</h2>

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

      {(error && <p className="text-red-500 font-bold">{error}</p>) ||
        (response && (
          <p className="text-green-500 font-bold">{response}</p>
        ))
      }

      <button
        className="bg-green-600 text-white p-2 rounded"
        onClick={handleSignup}>
        Sign Up
      </button>

      <p
        className="text-sm cursor-pointer text-blue-500"
        onClick={() => setView("login")}>
        Already have an account? Login
      </p>
    </div>
  )
}
