"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { SignaturePad } from "@/components/signature-pad"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, FileSignature, Calendar, MapPin, Package } from "lucide-react"
import { getContracts, saveContract, type Contract } from "@/lib/contracts"
import { getRoleDisplayName, type User } from "@/lib/auth"

function SignContractContent({ user }: { user: User }) {
  const [contract, setContract] = useState<Contract | null>(null)
  const [showSignaturePad, setShowSignaturePad] = useState(false)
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

    if (foundContract.status === "signed") {
      router.push(`/dashboard/edit/${contractId}`)
      return
    }

    setContract(foundContract)
  }, [contractId, user.email, router])

  const handleSignatureComplete = async (signature: string) => {
    if (!contract) return

    setIsLoading(true)

    const signedContract: Contract = {
      ...contract,
      status: "signed",
      signature,
      updatedAt: new Date().toISOString(),
    }

    saveContract(signedContract)

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    router.push("/dashboard")
  }

  const handleCancel = () => {
    setShowSignaturePad(false)
  }

  if (!contract) {
    return <div>Loading...</div>
  }

  if (showSignaturePad) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <SignaturePad onSignatureComplete={handleSignatureComplete} onCancel={handleCancel} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={() => router.push("/dashboard")} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-balance">Sign Contract</h1>
            <Badge variant="secondary">{contract.status}</Badge>
          </div>
          <p className="text-muted-foreground text-pretty">Review and sign your contract</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contract Preview */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Contract Preview</CardTitle>
              <CardDescription>Review the contract details before signing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Contract Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Event Date</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(contract.eventDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Venue</p>
                      <p className="text-sm text-muted-foreground">{contract.eventVenue}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium">Client</p>
                    <p className="text-sm text-muted-foreground">{contract.clientName}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Service Package</p>
                      <p className="text-sm text-muted-foreground">{contract.servicePackage}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Contract Content */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Contract Terms</h3>
                <div className="border rounded-lg p-4 bg-background max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm font-mono leading-relaxed">
                    {contract.contractContent || "No contract content provided."}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Signing Panel */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileSignature className="h-5 w-5" />
                Ready to Sign?
              </CardTitle>
              <CardDescription>
                By signing this contract, you agree to all terms and conditions outlined above.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                <h4 className="font-medium">Contract Summary</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vendor:</span>
                    <span>{getRoleDisplayName(user.role)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Client:</span>
                    <span>{contract.clientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service:</span>
                    <span className="text-right">{contract.servicePackage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span>{new Date(contract.eventDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-sm text-muted-foreground">
                  <p>Choose your signing method:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Draw your signature with mouse or touch</li>
                    <li>Type your name for a stylized signature</li>
                  </ul>
                </div>

                <Button
                  onClick={() => setShowSignaturePad(true)}
                  disabled={isLoading}
                  className="w-full gap-2"
                  size="lg"
                >
                  <FileSignature className="h-4 w-4" />
                  {isLoading ? "Processing..." : "Sign Contract"}
                </Button>

                <Button
                  variant="outline"
                  onClick={() => router.push(`/dashboard/edit/${contract.id}`)}
                  className="w-full"
                >
                  Edit Contract First
                </Button>
              </div>

              <div className="text-xs text-muted-foreground p-3 bg-muted/30 rounded border">
                <p className="font-medium mb-1">Legal Notice:</p>
                <p>
                  This digital signature has the same legal validity as a handwritten signature. Once signed, this
                  contract becomes legally binding.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function SignContractPage() {
  return (
    <AuthGuard>
      {(user) => (
        <DashboardLayout user={user}>
          <SignContractContent user={user} />
        </DashboardLayout>
      )}
    </AuthGuard>
  )
}
