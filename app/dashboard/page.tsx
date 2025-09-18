"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Calendar, MapPin, Edit, Trash2, FileText, CheckCircle } from "lucide-react"
import { getContracts, deleteContract, type Contract } from "@/lib/contracts"
import type { User } from "@/lib/auth"

function DashboardContent({ user }: { user: User }) {
  const [contracts, setContracts] = useState<Contract[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filter, setFilter] = useState<"all" | "draft" | "signed">("all")
  const router = useRouter()

  useEffect(() => {
    setContracts(getContracts(user.email))
  }, [user.email])

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch =
      contract.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.eventVenue.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === "all" || contract.status === filter
    return matchesSearch && matchesFilter
  })

  const handleDelete = (contractId: string) => {
    if (confirm("Are you sure you want to delete this contract?")) {
      deleteContract(contractId, user.email)
      setContracts(getContracts(user.email))
    }
  }

  const stats = {
    total: contracts.length,
    drafts: contracts.filter((c) => c.status === "draft").length,
    signed: contracts.filter((c) => c.status === "signed").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-balance">Contract Dashboard</h1>
          <p className="text-muted-foreground text-pretty">Manage your contracts and grow your business</p>
        </div>
        <Button onClick={() => router.push("/dashboard/new")} className="gap-2">
          <Plus className="h-4 w-4" />
          New Contract
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Draft Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.drafts}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Signed Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.signed}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search contracts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
            All
          </Button>
          <Button variant={filter === "draft" ? "default" : "outline"} size="sm" onClick={() => setFilter("draft")}>
            Drafts
          </Button>
          <Button variant={filter === "signed" ? "default" : "outline"} size="sm" onClick={() => setFilter("signed")}>
            Signed
          </Button>
        </div>
      </div>

      {/* Contracts List */}
      {filteredContracts.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No contracts found</h3>
            <p className="text-muted-foreground text-center mb-4">
              {searchTerm || filter !== "all"
                ? "Try adjusting your search or filters"
                : "Get started by creating your first contract"}
            </p>
            {!searchTerm && filter === "all" && (
              <Button onClick={() => router.push("/dashboard/new")} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Contract
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredContracts.map((contract) => (
            <Card key={contract.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2">
                      {contract.clientName}
                      {contract.status === "signed" && <CheckCircle className="h-4 w-4 text-green-600" />}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(contract.eventDate).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {contract.eventVenue}
                      </span>
                    </CardDescription>
                  </div>
                  <Badge variant={contract.status === "signed" ? "default" : "secondary"}>{contract.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{contract.servicePackage}</p>
                    <p className="text-xs text-muted-foreground">
                      Updated {new Date(contract.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(`/dashboard/edit/${contract.id}`)}
                      className="gap-1"
                    >
                      <Edit className="h-3 w-3" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(contract.id)}
                      className="gap-1 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      {(user) => (
        <DashboardLayout user={user}>
          <DashboardContent user={user} />
        </DashboardLayout>
      )}
    </AuthGuard>
  )
}
