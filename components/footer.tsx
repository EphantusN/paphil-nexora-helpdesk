export default function Footer() {
  return (
    <footer className="mt-auto bg-gray-800 py-6 text-center text-sm text-gray-300">
      <p>© {new Date().getFullYear()} Paphil Nexora IT Helpdesk. All rights reserved.</p>
      <p className="mt-1 text-gray-400">
        Designed & Developed with ❤️ by <span className="font-bold text-white">Paphil Nexora</span>
      </p>
      {/* Optional: You can add a link to your GitHub or Portfolio here later! */}
    </footer>
  )
}