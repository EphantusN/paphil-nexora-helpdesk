import { auth } from "../../auth"
import { redirect } from "next/navigation"
import { PrismaClient } from "@prisma/client"
import { revalidatePath } from "next/cache"
import Navbar from "../../components/navbar"
import Link from "next/link"

const prisma = new PrismaClient()

async function resolveTicket(formData: FormData) {
  "use server"
  const ticketId = formData.get("ticketId") as string
  await prisma.ticket.update({
    where: { id: ticketId },
    data: { status: "Resolved" }
  })
  revalidatePath("/dashboard")
}

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user) {
    redirect("/login")
  }

  const tickets = await prisma.ticket.findMany({
    include: { client: true },
    orderBy: { createdAt: "desc" },
  })

  const totalTickets = await prisma.ticket.count()
  const openTickets = await prisma.ticket.count({ where: { status: "Open" } })
  const totalAssets = await prisma.asset.count()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <Navbar />

      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">IT Helpdesk Dashboard</h1>
          <p className="text-gray-600">Welcome back, {session.user?.name || "User"}!</p>
        </div>
        <div className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
          {session.user?.email}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mb-8">
        <div className="rounded-lg bg-white p-6 shadow-md border-l-4 border-blue-500">
          <p className="text-sm font-medium text-gray-500">Total Tickets</p>
          <p className="text-3xl font-bold text-gray-800">{totalTickets}</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md border-l-4 border-red-500">
          <p className="text-sm font-medium text-gray-500">Open Tickets</p>
          <p className="text-3xl font-bold text-gray-800">{openTickets}</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md border-l-4 border-green-500">
          <p className="text-sm font-medium text-gray-500">Total Assets</p>
          <p className="text-3xl font-bold text-gray-800">{totalAssets}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg bg-white shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Client</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Priority</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Details</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{ticket.title}</div>
                  <div className="text-sm text-gray-500">{ticket.description?.substring(0, 50) || 'No description'}...</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{ticket.client?.name}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${ticket.priority === 'High' || ticket.priority === 'Critical' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                    {ticket.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800">
                    {ticket.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Link href={`/dashboard/tickets/${ticket.id}`} className="text-blue-600 hover:underline text-sm font-medium">
                    View Details
                  </Link>
                </td>
                <td className="px-6 py-4">
                  {ticket.status === 'Open' && (
                    <form action={resolveTicket}>
                      <input type="hidden" name="ticketId" value={ticket.id} />
                      <button type="submit" className="rounded bg-green-600 px-3 py-1 text-xs font-semibold text-white hover:bg-green-700">
                        Resolve
                      </button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {tickets.length === 0 && (
          <div className="p-8 text-center text-gray-500">No tickets found. Time to relax! ☕</div>
        )}
      </div>
    </div>
  )
}