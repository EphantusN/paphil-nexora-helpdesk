"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function NewAssetPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    // Grab all the data from the form at once using FormData
    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      type: formData.get("type"),
      serialNumber: formData.get("serialNumber"),
      status: formData.get("status"),
    }

    try {
      const response = await fetch("/api/assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        router.push("/assets") // Go back to the asset list
      } else {
        alert("Failed to create asset.")
      }
    } catch (error) {
      console.error(error)
      alert("Something went wrong.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-6 text-2xl font-bold text-gray-800">Add New Asset</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Asset Name</label>
            <input name="name" required className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., Dell Latitude 5520" />
          </div>

          {/* Type */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Type</label>
            <select name="type" required className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="Hardware">Hardware</option>
              <option value="Software">Software</option>
            </select>
          </div>

          {/* Serial Number */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Serial Number / License Key</label>
            <input name="serialNumber" required className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., SN-12345678" />
          </div>

          {/* Status */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Initial Status</label>
            <select name="status" className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="Available">Available</option>
              <option value="Assigned">Assigned</option>
              <option value="Broken">Broken</option>
              <option value="Retired">Retired</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button type="button" onClick={() => router.push("/assets")} className="flex-1 rounded border border-gray-300 bg-white py-2 font-semibold text-gray-700 hover:bg-gray-50">
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="flex-1 rounded bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:bg-blue-300">
              {isLoading ? "Saving..." : "Save Asset"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}