"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { validateLogin, saveUser } from "@/lib/auth"
import { Camera, ChefHat, Flower } from "lucide-react"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate loading delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const user = validateLogin(email, password)
    if (user) {
      saveUser(user)
      router.push("/dashboard")
    } else {
      setError("Invalid email or password. Please check your credentials.")
    }

    setIsLoading(false)
  }

  const testAccounts = [
    { email: "photographer@test.com", role: "Photographer", icon: Camera },
    { email: "caterer@test.com", role: "Caterer", icon: ChefHat },
    { email: "florist@test.com", role: "Florist", icon: Flower },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-balance">Vendor Contract Manager</h1>
          <p className="text-muted-foreground text-pretty">Sign in to manage your contracts and grow your business</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>Enter your credentials to access your account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm">Test Accounts</CardTitle>
            <CardDescription className="text-xs">Use these credentials to test the application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {testAccounts.map(({ email, role, icon: Icon }) => (
              <div
                key={email}
                className="flex items-center gap-3 p-2 rounded-md bg-muted/50 cursor-pointer hover:bg-muted transition-colors"
                onClick={() => {
                  setEmail(email)
                  setPassword("password123")
                }}
              >
                <Icon className="h-4 w-4 text-primary" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{email}</p>
                  <p className="text-xs text-muted-foreground">{role}</p>
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground text-center">
              Password: <code className="bg-muted px-1 rounded">password123</code>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
