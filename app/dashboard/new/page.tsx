"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { AIContractAssistant } from "@/components/ai-contract-assistant"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, Wand2 } from "lucide-react"
import { saveContract, generateContractId, SERVICE_PACKAGES, type Contract } from "@/lib/contracts"
import type { User } from "@/lib/auth"

function NewContractContent({ user }: { user: User }) {
  const [formData, setFormData] = useState({
    clientName: "",
    eventDate: "",
    eventVenue: "",
    servicePackage: "",
    contractContent: "",
  })
  const [showAIAssistant, setShowAIAssistant] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const contract: Contract = {
      id: generateContractId(),
      ...formData,
      status: "draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      vendorEmail: user.email,
    }

    saveContract(contract)
    router.push("/dashboard")
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const servicePackages = SERVICE_PACKAGES[user.role] || []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={() => router.push("/dashboard")} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-balance">Create New Contract</h1>
          <p className="text-muted-foreground text-pretty">Fill in the details to create a new contract</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Contract Details</CardTitle>
              <CardDescription>Enter the basic information for your new contract</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="clientName">Client Name *</Label>
                    <Input
                      id="clientName"
                      placeholder="Enter client name"
                      value={formData.clientName}
                      onChange={(e) => handleInputChange("clientName", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="eventDate">Event Date *</Label>
                    <Input
                      id="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => handleInputChange("eventDate", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="eventVenue">Event Venue *</Label>
                  <Input
                    id="eventVenue"
                    placeholder="Enter event venue"
                    value={formData.eventVenue}
                    onChange={(e) => handleInputChange("eventVenue", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="servicePackage">Service Package *</Label>
                  <Select
                    value={formData.servicePackage}
                    onValueChange={(value) => handleInputChange("servicePackage", value)}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a service package" />
                    </SelectTrigger>
                    <SelectContent>
                      {servicePackages.map((pkg) => (
                        <SelectItem key={pkg.value} value={pkg.label}>
                          <div className="flex items-center justify-between w-full">
                            <span>{pkg.label}</span>
                            {pkg.price && <span className="text-muted-foreground ml-2">{pkg.price}</span>}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="contractContent">Contract Content</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setShowAIAssistant(!showAIAssistant)}
                      className="gap-2"
                    >
                      <Wand2 className="h-3 w-3" />
                      {showAIAssistant ? "Hide" : "Show"} AI Assistant
                    </Button>
                  </div>
                  <Textarea
                    id="contractContent"
                    placeholder="Enter contract terms and conditions..."
                    value={formData.contractContent}
                    onChange={(e) => handleInputChange("contractContent", e.target.value)}
                    rows={12}
                    className="resize-none font-mono text-sm"
                  />
                </div>

                <div className="flex gap-4">
                  <Button type="submit" disabled={isLoading} className="gap-2">
                    <Save className="h-4 w-4" />
                    {isLoading ? "Creating..." : "Create Contract"}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => router.push("/dashboard")}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* AI Assistant */}
        {showAIAssistant && (
          <div className="lg:col-span-1">
            <AIContractAssistant
              role={user.role}
              clientName={formData.clientName}
              eventDate={formData.eventDate}
              eventVenue={formData.eventVenue}
              servicePackage={formData.servicePackage}
              currentContent={formData.contractContent}
              onContentUpdate={(content) => handleInputChange("contractContent", content)}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default function NewContractPage() {
  return (
    <AuthGuard>
      {(user) => (
        <DashboardLayout user={user}>
          <NewContractContent user={user} />
        </DashboardLayout>
      )}
    </AuthGuard>
  )
}
