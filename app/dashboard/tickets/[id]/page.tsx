"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "../../../../components/navbar"

export default function TicketDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const [ticket, setTicket] = useState<any>(null)
  const [comments, setComments] = useState<any[]>([])
  const [newComment, setNewComment] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [resolvedId, setResolvedId] = useState<string | null>(null)

  // Unwrap params (Next.js 15 requirement)
  const [id, setId] = useState("")
  useEffect(() => {
    params.then(p => {
      setId(p.id)
      fetchTicketData(p.id)
    })
  }, [params])

  async function fetchTicketData(ticketId: string) {
    // In a real app, you'd fetch this from an API. For simplicity, we'll use a quick fetch.
    // (We will rely on the fact that we can just fetch from a simple API we make, or we can just use the existing data)
    // To keep it simple, let's just fetch the comments and basic ticket info.
    const res = await fetch(`/api/tickets/${ticketId}`)
    if (res.ok) {
      const data = await res.json()
      setTicket(data.ticket)
      setComments(data.comments)
    }
  }

  async function handleAddComment(e: React.FormEvent) {
    e.preventDefault()
    if (!newComment.trim()) return
    setIsLoading(true)

    const res = await fetch(`/api/tickets/${id}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: newComment }),
    })

    if (res.ok) {
      const data = await res.json()
      setComments([...comments, data.comment])
      setNewComment("")
    }
    setIsLoading(false)
  }

  async function handleResolve() {
    setIsLoading(true)
    const res = await fetch(`/api/tickets/${id}`, { method: "POST" }) // Uses the PATCH/POST route we made earlier
    if (res.ok) {
      setResolvedId(id)
      router.push("/dashboard") // Go back to dashboard after resolving
    }
    setIsLoading(false)
  }

  if (!ticket) return <div className="min-h-screen bg-gray-50 p-8 text-center">Loading ticket...</div>

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <Navbar />
      
      <div className="mx-auto max-w-3xl">
        <button onClick={() => router.push("/dashboard")} className="mb-4 text-sm text-blue-600 hover:underline">
          ← Back to Dashboard
        </button>

        {/* Ticket Info Card */}
        <div className="mb-6 rounded-lg bg-white p-6 shadow-md">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">{ticket.title}</h1>
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${ticket.status === 'Open' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
              {ticket.status}
            </span>
          </div>
          <p className="text-gray-600 mb-4">{ticket.description}</p>
          <div className="text-sm text-gray-500">
            <p><strong>Priority:</strong> {ticket.priority}</p>
            <p><strong>Created by:</strong> {ticket.client?.name}</p>
          </div>
          
          {ticket.status === 'Open' && !resolvedId && (
            <button 
              onClick={handleResolve}
              disabled={isLoading}
              className="mt-4 rounded bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:bg-green-300"
            >
              {isLoading ? "Resolving..." : "Mark as Resolved"}
            </button>
          )}
        </div>

        {/* Comments Section */}
        <div className="rounded-lg bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-bold text-gray-800">Comments</h2>
          
          <div className="mb-6 space-y-4 max-h-96 overflow-y-auto">
            {comments.length === 0 && <p className="text-gray-500 italic">No comments yet.</p>}
            {comments.map((comment: any) => (
              <div key={comment.id} className="rounded border border-gray-200 bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-700">{comment.author?.name || "Unknown"}</p>
                <p className="mt-1 text-gray-800">{comment.content}</p>
                <p className="mt-2 text-xs text-gray-400">
                  {new Date(comment.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="mt-4">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add an update or comment..."
              rows={3}
              className="w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button 
              type="submit" 
              disabled={isLoading}
              className="mt-2 rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-blue-300"
            >
              {isLoading ? "Posting..." : "Post Comment"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}