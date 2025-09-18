"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, RefreshCw, Copy, Check, Wand2 } from "lucide-react"
import { generateContractContent } from "@/lib/ai-contract-templates"
import type { VendorRole } from "@/lib/auth"

interface AIContractAssistantProps {
  role: VendorRole
  clientName: string
  eventDate: string
  eventVenue: string
  servicePackage: string
  currentContent: string
  onContentUpdate: (content: string) => void
}

export function AIContractAssistant({
  role,
  clientName,
  eventDate,
  eventVenue,
  servicePackage,
  currentContent,
  onContentUpdate,
}: AIContractAssistantProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState("")
  const [showGenerated, setShowGenerated] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    setIsGenerating(true)
    setShowGenerated(false)

    // Simulate AI generation delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const content = generateContractContent(role, clientName, eventDate, eventVenue, servicePackage)
    setGeneratedContent(content)
    setShowGenerated(true)
    setIsGenerating(false)
  }

  const handleRegenerate = async () => {
    setIsGenerating(true)

    // Simulate regeneration delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const content = generateContractContent(role, clientName, eventDate, eventVenue, servicePackage)
    setGeneratedContent(content)
    setIsGenerating(false)
  }

  const handleInsert = () => {
    onContentUpdate(generatedContent)
    setShowGenerated(false)
  }

  const handleAppend = () => {
    const newContent = currentContent ? `${currentContent}\n\n${generatedContent}` : generatedContent
    onContentUpdate(newContent)
    setShowGenerated(false)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedContent)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getRoleDisplayName = (role: VendorRole) => {
    const names = {
      photographer: "Photography",
      caterer: "Catering",
      florist: "Floral",
    }
    return names[role]
  }

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Wand2 className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg">AI Contract Assistant</CardTitle>
          <Badge variant="secondary" className="text-xs">
            {getRoleDisplayName(role)} Services
          </Badge>
        </div>
        <CardDescription>Generate professional contract content tailored to your {role} business</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!showGenerated ? (
          <div className="text-center py-6">
            <Sparkles className="h-12 w-12 text-primary/60 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Ready to generate contract content?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              I'll create professional contract terms based on your service type and event details
            </p>
            <Button onClick={handleGenerate} disabled={isGenerating} className="gap-2">
              {isGenerating ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate Contract Content
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Generated Contract Content</h4>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleCopy} className="gap-1 bg-transparent">
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRegenerate}
                  disabled={isGenerating}
                  className="gap-1 bg-transparent"
                >
                  <RefreshCw className={`h-3 w-3 ${isGenerating ? "animate-spin" : ""}`} />
                  Regenerate
                </Button>
              </div>
            </div>

            <div className="border rounded-lg p-4 bg-muted/50 max-h-96 overflow-y-auto">
              <pre className="whitespace-pre-wrap text-sm font-mono">
                {isGenerating ? "Generating new content..." : generatedContent}
              </pre>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleInsert} className="flex-1">
                Replace Current Content
              </Button>
              <Button onClick={handleAppend} variant="outline" className="flex-1 bg-transparent">
                Append to Current
              </Button>
            </div>

            <Button variant="ghost" size="sm" onClick={() => setShowGenerated(false)} className="w-full">
              Close Assistant
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
