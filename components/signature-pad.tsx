"use client"

import type React from "react"

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eraser, RotateCcw, Check, Pen, Type } from "lucide-react"

interface SignaturePadProps {
  onSignatureComplete: (signature: string) => void
  onCancel: () => void
}

export function SignaturePad({ onSignatureComplete, onCancel }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [typedName, setTypedName] = useState("")
  const [activeTab, setActiveTab] = useState("draw")

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = 400
    canvas.height = 200

    // Set drawing styles
    ctx.strokeStyle = "#000000"
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    // Fill with white background
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    setIsDrawing(true)

    const rect = canvas.getBoundingClientRect()
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY

    const x = clientX - rect.left
    const y = clientY - rect.top

    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY

    const x = clientX - rect.left
    const y = clientY - rect.top

    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  const generateTypedSignature = () => {
    const canvas = canvasRef.current
    if (!canvas || !typedName.trim()) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Set signature font style
    ctx.fillStyle = "#000000"
    ctx.font = "32px 'Dancing Script', cursive, serif"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"

    // Draw the typed name in signature style
    ctx.fillText(typedName, canvas.width / 2, canvas.height / 2)
  }

  const saveSignature = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Check if canvas has content (not just white background)
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imageData.data
    let hasContent = false

    // Check if there are any non-white pixels
    for (let i = 0; i < data.length; i += 4) {
      if (data[i] !== 255 || data[i + 1] !== 255 || data[i + 2] !== 255) {
        hasContent = true
        break
      }
    }

    if (!hasContent && activeTab === "draw") {
      alert("Please draw your signature before saving.")
      return
    }

    if (!typedName.trim() && activeTab === "type") {
      alert("Please enter your name before saving.")
      return
    }

    if (activeTab === "type") {
      generateTypedSignature()
      // Wait a bit for the text to render
      setTimeout(() => {
        const dataURL = canvas.toDataURL("image/png")
        onSignatureComplete(dataURL)
      }, 100)
    } else {
      const dataURL = canvas.toDataURL("image/png")
      onSignatureComplete(dataURL)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Pen className="h-5 w-5" />
          Digital Signature
        </CardTitle>
        <CardDescription>Sign your contract by drawing or typing your signature</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="draw" className="gap-2">
              <Pen className="h-4 w-4" />
              Draw Signature
            </TabsTrigger>
            <TabsTrigger value="type" className="gap-2">
              <Type className="h-4 w-4" />
              Type Signature
            </TabsTrigger>
          </TabsList>

          <TabsContent value="draw" className="space-y-4">
            <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg p-4 bg-muted/20">
              <canvas
                ref={canvasRef}
                className="border border-border rounded bg-white cursor-crosshair touch-none w-full"
                style={{ maxWidth: "400px", height: "200px" }}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
              />
              <p className="text-sm text-muted-foreground mt-2 text-center">
                Draw your signature in the box above using your mouse or finger
              </p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={clearCanvas} className="gap-2 bg-transparent">
                <Eraser className="h-4 w-4" />
                Clear
              </Button>
              <Button variant="outline" onClick={() => window.location.reload()} className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="type" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="typedName">Your Full Name</Label>
                <Input
                  id="typedName"
                  placeholder="Enter your full name"
                  value={typedName}
                  onChange={(e) => setTypedName(e.target.value)}
                  className="text-lg"
                />
              </div>

              <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg p-4 bg-muted/20">
                <div className="bg-white border border-border rounded p-4 h-32 flex items-center justify-center">
                  {typedName ? (
                    <span className="text-3xl text-center" style={{ fontFamily: "'Dancing Script', cursive, serif" }}>
                      {typedName}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">Your signature will appear here</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-2 text-center">
                  Preview of your typed signature in elegant script font
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex gap-4 pt-4 border-t">
          <Button onClick={saveSignature} className="flex-1 gap-2">
            <Check className="h-4 w-4" />
            Save Signature
          </Button>
          <Button variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
