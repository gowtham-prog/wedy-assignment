"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DataManagement } from "@/components/data-management"
import type { User } from "@/lib/auth"

function SettingsContent({ user }: { user: User }) {
  const [refreshKey, setRefreshKey] = useState(0)

  const handleDataChange = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return <DataManagement user={user} onDataChange={handleDataChange} />
}

export default function SettingsPage() {
  return (
    <AuthGuard>
      {(user) => (
        <DashboardLayout user={user}>
          <SettingsContent user={user} />
        </DashboardLayout>
      )}
    </AuthGuard>
  )
}
