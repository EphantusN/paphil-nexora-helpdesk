// We import the bouncer's VIP pass checker
import { auth } from "../auth" 
import { redirect } from "next/navigation"

// This is a Server Component (it runs on the server, not the browser)
export default async function HomePage() {
  // 1. Check if the user is logged in
  const session = await auth()

  // 2. If they are NOT logged in, kick them back to the login page!
  if (!session?.user) {
    redirect("/login")
  }

  // 3. If they ARE logged in, show them the dashboard!
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="text-center rounded-lg bg-white p-10 shadow-xl">
        <h1 className="text-4xl font-bold text-gray-800">
          Welcome to the IT Helpdesk, {session.user.name}! 🎧
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          You are successfully logged in.
        </p>
        <p className="mt-2 text-sm text-gray-400">
          (Your email: {session.user.email})
        </p>
        
        <div className="mt-8">
          <p className="text-blue-500 font-semibold">
            🚀 Step 2 is officially COMPLETE! 
          </p>
        </div>
      </div>
    </div>
  )
}