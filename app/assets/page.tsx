import { auth } from "../../auth"
import { redirect } from "next/navigation"
import { PrismaClient, Asset } from "@prisma/client"
import Link from "next/link" // 👈 Added this so the button works!

const prisma = new PrismaClient()

type AssetWithAssignedUser = Asset & { assignedToUser: { name: string } | null }

export default async function AssetsPage() {
  // 1. Security Check: Are they logged in?
  const session = await auth()
  if (!session?.user) {
    redirect("/login")
  }

  // 2. Fetch all assets, including who they are assigned to
  const assets: AssetWithAssignedUser[] = await prisma.asset.findMany({
    include: {
      assignedToUser: true, 
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  // Helper function to get the right color for the status badge
  function getStatusColor(status: string) {
    switch (status) {
      case "Available": return "bg-green-100 text-green-800"
      case "Assigned": return "bg-blue-100 text-blue-800"
      case "Broken": return "bg-red-100 text-red-800"
      case "Retired": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Asset Management</h1>
          <p className="text-gray-600">Track all company hardware and software.</p>
        </div>
        
        {/* 👇 FIXED: Changed from a dummy <button> to a real <Link> */}
        <Link href="/assets/new" className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
          + Add New Asset
        </Link>
      </div>

      {/* Assets Table */}
      <div className="overflow-hidden rounded-lg bg-white shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Serial Number</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Assigned To</th>
            </tr>
          </thead>
          
          {/* 👇 FIXED: Removed the giant VS Code auto-generated types! */}
          <tbody className="divide-y divide-gray-200 bg-white">
            {assets.map((asset) => (
              <tr key={asset.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{asset.name}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{asset.type}</td>
                <td className="px-6 py-4 text-sm font-mono text-gray-600">{asset.serialNumber}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${getStatusColor(asset.status)}`}>
                    {asset.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {asset.assignedToUser?.name || "Unassigned"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {assets.length === 0 && (
          <div className="p-8 text-center text-gray-500">No assets found in the system.</div>
        )}
      </div>
    </div>
  )
}