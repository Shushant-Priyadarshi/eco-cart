// src/components/Dashboard.tsx
import { useEffect, useState } from "react"

import { supabase } from "../lib/supabase"

type Item = {
  id: string
  product_name: string
  carbon_value: number
}

export default function Dashboard({ setView }) {
  const [items, setItems] = useState<Item[]>([])

  const fetchData = async () => {
    const { data, error } = await supabase
      .from("footprint_logs")
      .select("*")
      .order("created_at", { ascending: false })

    if (!error) {
      setItems(data)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleDelete = async (id: string) => {
    // 1. Instantly update UI
    setItems((prev) => prev.filter((item) => item.id !== id))

    // 2. Then delete from DB
    const { error } = await supabase
      .from("footprint_logs")
      .delete()
      .eq("id", id)

    if (error) {
      console.error("Delete failed:", error)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    localStorage.removeItem("userId")
    setView("login")
  }

  const trimName = (name: string, maxLength = 40) => {
    if (name.length <= maxLength) return name
    return name.slice(0, maxLength) + "..."
  }

  const carbonToKm = (carbon: number) => {
    return Math.round(carbon * 4)
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">Eco Dashboard 🌍</h2>

      <table className="w-full text-sm border">
        <thead>
          <tr className="border-b">
            <th className="p-1">Product</th>
            <th className="p-1">Impact</th>
            <th className="p-1">Action</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item: any) => {
            const km = carbonToKm(item.carbon_value)

            return (
              <tr key={item.id} className="border-b">
                <td className="p-1">{trimName(item.product_name)}</td>
                <td className="p-1">
                  🚗 {km} km
                  <div className="text-xs text-gray-500">
                    ({item.carbon_value.toFixed(2)} kg CO₂)
                  </div>
                </td>

                <td className="p-1">
                  <button
                    className="text-red-500 font-bold"
                    onClick={() => handleDelete(item.id)}>
                    ✕
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <button
        className="bg-gray-200 p-2 rounded"
        onClick={() => handleLogout()}>
        Logout
      </button>
    </div>
  )
}
