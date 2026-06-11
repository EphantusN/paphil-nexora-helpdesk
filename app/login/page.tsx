"use client" // This tells Next.js: "Hey, this page has buttons and typing!"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault() // Stop the page from refreshing
    setError("") // Clear any old errors

    // Call our bouncer to check the email and password
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false, // We handle the redirect ourselves
    })

    if (result?.error) {
      setError("Invalid email or password. Try again!")
    } else {
      // Success! Send them to the home page
      router.push("/")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">IT Helpdesk Login</h1>
        
        {error && <p className="mb-4 text-center text-red-500">{error}</p>}

        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="you@company.com"
            required
          />
        </div>

        <div className="mb-6">
          <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="••••••••"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full rounded bg-blue-600 py-2 font-bold text-white hover:bg-blue-700"
        >
          Log In
        </button>
             <p className="mt-4 text-center text-sm text-gray-600">
       Don't have an account?{" "}
       <Link href="/register" className="font-semibold text-blue-600 hover:underline">
         Sign Up
       </Link>
     </p>
      </form>
    </div>
  )
}