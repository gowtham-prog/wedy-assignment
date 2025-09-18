"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { AIContractAssistant } from "@/components/ai-contract-assistant"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Save, FileSignature, Wand2 } from "lucide-react"
import { getContracts, saveContract, SERVICE_PACKAGES, type Contract } from "@/lib/contracts"
import type { User } from "@/lib/auth"

function EditContractContent({ user }: { user: User }) {
  const [contract, setContract] = useState<Contract | null>(null)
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
  const params = useParams()
  const contractId = params.id as string

  useEffect(() => {
    const contracts = getContracts(user.email)
    const foundContract = contracts.find((c) => c.id === contractId)

    if (!foundContract) {
      router.push("/dashboard")
      return
    }

    setContract(foundContract)
    setFormData({
      clientName: foundContract.clientName,
      eventDate: foundContract.eventDate,
      eventVenue: foundContract.eventVenue,
      servicePackage: foundContract.servicePackage,
      contractContent: foundContract.contractContent,
    })
  }, [contractId, user.email, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!contract) return

    setIsLoading(true)

    const updatedContract: Contract = {
      ...contract,
      ...formData,
      updatedAt: new Date().toISOString(),
    }

    saveContract(updatedContract)
    router.push("/dashboard")
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const servicePackages = SERVICE_PACKAGES[user.role] || []

  if (!contract) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={() => router.push("/dashboard")} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-balance">Edit Contract</h1>
            <Badge variant={contract.status === "signed" ? "default" : "secondary"}>{contract.status}</Badge>
          </div>
          <p className="text-muted-foreground text-pretty">Update contract details and content</p>
        </div>
        {contract.status === "draft" && (
          <Button onClick={() => router.push(`/dashboard/sign/${contract.id}`)} className="gap-2">
            <FileSignature className="h-4 w-4" />
            Sign Contract
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contract Details</CardTitle>
              <CardDescription>
                {contract.status === "signed"
                  ? "This contract has been signed and cannot be modified"
                  : "Update the contract information below"}
              </CardDescription>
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
                      disabled={contract.status === "signed"}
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
                      disabled={contract.status === "signed"}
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
                    disabled={contract.status === "signed"}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="servicePackage">Service Package *</Label>
                  <Select
                    value={formData.servicePackage}
                    onValueChange={(value) => handleInputChange("servicePackage", value)}
                    disabled={contract.status === "signed"}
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
                    {contract.status === "draft" && (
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
                    )}
                  </div>
                  <Textarea
                    id="contractContent"
                    placeholder="Enter contract terms and conditions..."
                    value={formData.contractContent}
                    onChange={(e) => handleInputChange("contractContent", e.target.value)}
                    disabled={contract.status === "signed"}
                    rows={12}
                    className="resize-none font-mono text-sm"
                  />
                </div>

                {contract.status === "draft" && (
                  <div className="flex gap-4">
                    <Button type="submit" disabled={isLoading} className="gap-2">
                      <Save className="h-4 w-4" />
                      {isLoading ? "Saving..." : "Save Changes"}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => router.push("/dashboard")}>
                      Cancel
                    </Button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {contract.signature && (
            <Card>
              <CardHeader>
                <CardTitle>Digital Signature</CardTitle>
                <CardDescription>
                  This contract was signed on {new Date(contract.updatedAt).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg p-4 bg-muted/50">
                  <img
                    src={contract.signature || "/placeholder.svg"}
                    alt="Digital signature"
                    className="max-h-20 object-contain"
                  />
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* AI Assistant */}
        {showAIAssistant && contract.status === "draft" && (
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

export default function EditContractPage() {
  return (
    <AuthGuard>
      {(user) => (
        <DashboardLayout user={user}>
          <EditContractContent user={user} />
        </DashboardLayout>
      )}
    </AuthGuard>
  )
}
