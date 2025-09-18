"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Download,
  Upload,
  Database,
  Shield,
  HardDrive,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  FileText,
} from "lucide-react"
import { StorageManager, type StorageStats } from "@/lib/storage"
import type { User } from "@/lib/auth"

interface DataManagementProps {
  user: User
  onDataChange?: () => void
}

export function DataManagement({ user, onDataChange }: DataManagementProps) {
  const [stats, setStats] = useState<StorageStats>(StorageManager.getStorageStats(user.email))
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const refreshStats = () => {
    setStats(StorageManager.getStorageStats(user.email))
  }

  const handleBackup = async () => {
    setIsLoading(true)
    setMessage(null)

    const success = StorageManager.createBackup(user.email)

    if (success) {
      setMessage({ type: "success", text: "Backup created successfully!" })
      refreshStats()
    } else {
      setMessage({ type: "error", text: "Failed to create backup. Please try again." })
    }

    setIsLoading(false)
  }

  const handleRestore = async () => {
    if (!confirm("This will replace all current contracts with the backup. Are you sure?")) {
      return
    }

    setIsLoading(true)
    setMessage(null)

    const success = StorageManager.restoreFromBackup(user.email)

    if (success) {
      setMessage({ type: "success", text: "Data restored from backup successfully!" })
      refreshStats()
      onDataChange?.()
    } else {
      setMessage({ type: "error", text: "Failed to restore backup. No valid backup found." })
    }

    setIsLoading(false)
  }

  const handleExport = () => {
    try {
      const data = StorageManager.exportData(user.email)
      const blob = new Blob([data], { type: "application/json" })
      const url = URL.createObjectURL(blob)

      const a = document.createElement("a")
      a.href = url
      a.download = `contracts-${user.email}-${new Date().toISOString().split("T")[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      setMessage({ type: "success", text: "Contracts exported successfully!" })
    } catch (error) {
      setMessage({ type: "error", text: "Failed to export contracts." })
    }
  }

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      if (!content) return

      setIsLoading(true)
      const result = StorageManager.importData(user.email, content)

      if (result.success) {
        setMessage({ type: "success", text: result.message })
        refreshStats()
        onDataChange?.()
      } else {
        setMessage({ type: "error", text: result.message })
      }

      setIsLoading(false)
    }

    reader.readAsText(file)
    event.target.value = "" // Reset input
  }

  const handleClearAll = async () => {
    if (!confirm("This will permanently delete ALL your contracts. This action cannot be undone. Are you sure?")) {
      return
    }

    if (!confirm('Last warning: This will delete everything. Type "DELETE" to confirm.')) {
      return
    }

    setIsLoading(true)
    const success = StorageManager.clearAllContracts(user.email)

    if (success) {
      setMessage({ type: "success", text: "All contracts deleted successfully." })
      refreshStats()
      onDataChange?.()
    } else {
      setMessage({ type: "error", text: "Failed to delete contracts." })
    }

    setIsLoading(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-balance">Data Management</h2>
        <p className="text-muted-foreground text-pretty">Backup, restore, and manage your contract data</p>
      </div>

      {message && (
        <Alert variant={message.type === "error" ? "destructive" : "default"}>
          {message.type === "success" ? <CheckCircle className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      )}

      {/* Storage Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Storage Statistics
          </CardTitle>
          <CardDescription>Overview of your contract data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <FileText className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{stats.totalContracts}</div>
              <div className="text-xs text-muted-foreground">Total Contracts</div>
            </div>
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <FileText className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold text-orange-600">{stats.draftContracts}</div>
              <div className="text-xs text-muted-foreground">Draft Contracts</div>
            </div>
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <CheckCircle className="h-6 w-6 mx-auto mb-2 text-primary"  />
              <div className="text-2xl font-bold text-green-600">{stats.signedContracts}</div>
              <div className="text-xs text-muted-foreground">Signed Contracts</div>
            </div>
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <HardDrive className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{stats.storageUsed}</div>
              <div className="text-xs text-muted-foreground">Storage Used</div>
            </div>
          </div>

          {stats.lastBackup && (
            <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                <Shield className="h-4 w-4" />
                <span className="text-sm font-medium">Last backup: {new Date(stats.lastBackup).toLocaleString()}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Backup & Restore */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Backup & Restore
          </CardTitle>
          <CardDescription>Create backups of your data and restore from previous backups</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button onClick={handleBackup} disabled={isLoading} className="gap-2">
              <Shield className="h-4 w-4" />
              Create Backup
            </Button>
            <Button
              onClick={handleRestore}
              disabled={isLoading || !stats.lastBackup}
              variant="outline"
              className="gap-2 bg-transparent"
            >
              <RefreshCw className="h-4 w-4" />
              Restore Backup
            </Button>
          </div>

          {!stats.lastBackup && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>No backup found. Create a backup to protect your data.</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Import & Export */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Import & Export
          </CardTitle>
          <CardDescription>Export your contracts or import from another device</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button onClick={handleExport} variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export Contracts
            </Button>
            <div>
              <Label htmlFor="import-file" className="sr-only">
                Import contracts
              </Label>
              <Input
                id="import-file"
                type="file"
                accept=".json"
                onChange={handleImport}
                disabled={isLoading}
                className="hidden"
              />
              <Button
                onClick={() => document.getElementById("import-file")?.click()}
                variant="outline"
                className="gap-2"
                disabled={isLoading}
              >
                <Upload className="h-4 w-4" />
                Import Contracts
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            Danger Zone
          </CardTitle>
          <CardDescription>Irreversible actions that will permanently delete your data</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleClearAll} disabled={isLoading} variant="destructive" className="gap-2">
            <AlertTriangle className="h-4 w-4" />
            Delete All Contracts
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            This action cannot be undone. Make sure you have a backup first.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
