"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function NewTicketPage() {
  const router = useRouter()
  
  // 1. Remember what the user is typing
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("Medium")
  const [isLoading, setIsLoading] = useState(false)

  // 2. What happens when they click "Submit"
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault() // Stop the page from refreshing
    setIsLoading(true) // Show a "loading..." state on the button

    try {
      // 3. Send the data to our Mailbox (the API route we built earlier!)
      const response = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, priority }),
      })

      if (response.ok) {
        // 4. Success! Send them back to the dashboard to see their new ticket
        router.push("/dashboard")
      } else {
        alert("Something went wrong. Please try again.")
      }
    } catch (error) {
      console.error(error)
      alert("Failed to create ticket.")
    } finally {
      setIsLoading(false) // Turn off the loading state
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-6 text-2xl font-bold text-gray-800">Create New IT Ticket</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Input */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Issue Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., My printer is jammed"
              required
            />
          </div>

          {/* Description Input */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Please provide as much detail as possible..."
              required
            />
          </div>

          {/* Priority Dropdown */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="flex-1 rounded border border-gray-300 bg-white py-2 font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 rounded bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:bg-blue-300"
            >
              {isLoading ? "Submitting..." : "Submit Ticket"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
