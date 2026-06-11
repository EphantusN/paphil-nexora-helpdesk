import { auth } from "../auth"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function HomePage() {
  // 1. Security Check
  const session = await auth()
  if (!session?.user) {
    redirect("/login")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-8">
      <div className="text-center max-w-2xl rounded-2xl bg-white p-12 shadow-2xl border-t-4 border-blue-600">
        
        {/* App Icon */}
        <div className="mb-4 text-5xl">🎧</div>
        
        {/* Welcome Message */}
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome back, {session.user.name}!
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          You are securely logged into the <span className="font-bold text-blue-600">Paphil Nexora IT Helpdesk</span>.
        </p>
        <p className="mt-2 text-sm text-gray-400">
          (Secure session active for: {session.user.email})
        </p>
        
        {/* Quick Action Buttons */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link 
            href="/dashboard" 
            className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white shadow-md hover:bg-blue-700 transition"
          >
            View Tickets 🎫
          </Link>
          <Link 
            href="/assets" 
            className="rounded-lg bg-white border border-gray-300 px-8 py-3 font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition"
          >
            Manage Assets 💻
          </Link>
        </div>

        {/* Professional Footer / Credits */}
        <div className="mt-10 pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Enterprise System Engineered by <span className="font-semibold text-gray-600">Ephantus Ng'ethe</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">
            © {new Date().getFullYear()} Paphil Nexora Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}