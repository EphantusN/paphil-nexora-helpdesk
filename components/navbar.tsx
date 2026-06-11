import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md mb-8">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        {/* App Name */}
        <div className="text-xl font-bold text-blue-600">
           🎧 Paphil Nexora IT Helpdesk
        </div>
        
        {/* Navigation Links */}
        <div className="flex gap-6 items-center">
          <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium">
            Tickets
          </Link>
          <Link href="/assets" className="text-gray-600 hover:text-blue-600 font-medium">
            Assets
          </Link>
          
          {/* Logout Button */}
          <Link href="/api/auth/signout" className="rounded bg-red-500 px-3 py-1 text-sm font-semibold text-white hover:bg-red-600">
            Logout
          </Link>
        </div>
      </div>
    </nav>
  )
}