export interface StorageStats {
  totalContracts: number
  draftContracts: number
  signedContracts: number
  lastBackup?: string
  storageUsed: string
}

export class StorageManager {
  private static readonly STORAGE_PREFIX = "vendor_contract_"
  private static readonly BACKUP_KEY = "vendor_contract_backup"
  private static readonly STATS_KEY = "vendor_contract_stats"

  static isStorageAvailable(): boolean {
    try {
      const test = "__storage_test__"
      localStorage.setItem(test, test)
      localStorage.removeItem(test)
      return true
    } catch {
      return false
    }
  }

  static getStorageUsage(): string {
    if (!this.isStorageAvailable()) return "0 KB"

    let totalSize = 0
    for (const key in localStorage) {
      if (key.startsWith(this.STORAGE_PREFIX)) {
        totalSize += localStorage[key].length + key.length
      }
    }

    // Convert to KB/MB
    if (totalSize < 1024) return `${totalSize} B`
    if (totalSize < 1024 * 1024) return `${(totalSize / 1024).toFixed(1)} KB`
    return `${(totalSize / (1024 * 1024)).toFixed(1)} MB`
  }

  static validateContractData(data: any): boolean {
    if (!data || typeof data !== "object") return false

    const required = ["id", "clientName", "eventDate", "eventVenue", "servicePackage", "status", "vendorEmail"]
    return required.every((field) => field in data && data[field] !== null && data[field] !== undefined)
  }

  static safeGetItem(key: string): string | null {
    try {
      return localStorage.getItem(key)
    } catch (error) {
      console.error("Error reading from localStorage:", error)
      return null
    }
  }

  static safeSetItem(key: string, value: string): boolean {
    try {
      localStorage.setItem(key, value)
      return true
    } catch (error) {
      console.error("Error writing to localStorage:", error)
      return false
    }
  }

  static createBackup(vendorEmail: string): boolean {
    try {
      const contracts = this.getAllContracts(vendorEmail)
      const backup = {
        vendorEmail,
        contracts,
        timestamp: new Date().toISOString(),
        version: "1.0",
      }

      const backupData = JSON.stringify(backup)
      return this.safeSetItem(`${this.BACKUP_KEY}_${vendorEmail}`, backupData)
    } catch (error) {
      console.error("Error creating backup:", error)
      return false
    }
  }

  static restoreFromBackup(vendorEmail: string): boolean {
    try {
      const backupData = this.safeGetItem(`${this.BACKUP_KEY}_${vendorEmail}`)
      if (!backupData) return false

      const backup = JSON.parse(backupData)
      if (!backup.contracts || !Array.isArray(backup.contracts)) return false

      // Validate all contracts before restoring
      const validContracts = backup.contracts.filter((contract: any) => this.validateContractData(contract))

      if (validContracts.length === 0) return false

      // Clear existing data and restore
      this.clearAllContracts(vendorEmail)
      return this.safeSetItem(`contracts_${vendorEmail}`, JSON.stringify(validContracts))
    } catch (error) {
      console.error("Error restoring backup:", error)
      return false
    }
  }

  static getAllContracts(vendorEmail: string): any[] {
    try {
      const stored = this.safeGetItem(`contracts_${vendorEmail}`)
      if (!stored) return []

      const contracts = JSON.parse(stored)
      if (!Array.isArray(contracts)) return []

      // Validate and filter contracts
      return contracts.filter((contract) => this.validateContractData(contract))
    } catch (error) {
      console.error("Error reading contracts:", error)
      return []
    }
  }

  static clearAllContracts(vendorEmail: string): boolean {
    try {
      localStorage.removeItem(`contracts_${vendorEmail}`)
      return true
    } catch (error) {
      console.error("Error clearing contracts:", error)
      return false
    }
  }

  static getStorageStats(vendorEmail: string): StorageStats {
    const contracts = this.getAllContracts(vendorEmail)
    const backupData = this.safeGetItem(`${this.BACKUP_KEY}_${vendorEmail}`)

    let lastBackup: string | undefined
    if (backupData) {
      try {
        const backup = JSON.parse(backupData)
        lastBackup = backup.timestamp
      } catch {
        // Ignore parsing errors
      }
    }

    return {
      totalContracts: contracts.length,
      draftContracts: contracts.filter((c) => c.status === "draft").length,
      signedContracts: contracts.filter((c) => c.status === "signed").length,
      lastBackup,
      storageUsed: this.getStorageUsage(),
    }
  }

  static exportData(vendorEmail: string): string {
    const contracts = this.getAllContracts(vendorEmail)
    const exportData = {
      vendorEmail,
      contracts,
      exportDate: new Date().toISOString(),
      version: "1.0",
    }
    return JSON.stringify(exportData, null, 2)
  }

  static importData(vendorEmail: string, jsonData: string): { success: boolean; message: string; imported: number } {
    try {
      const data = JSON.parse(jsonData)

      if (!data.contracts || !Array.isArray(data.contracts)) {
        return { success: false, message: "Invalid data format", imported: 0 }
      }

      const validContracts = data.contracts.filter((contract: any) => this.validateContractData(contract))

      if (validContracts.length === 0) {
        return { success: false, message: "No valid contracts found", imported: 0 }
      }

      // Merge with existing contracts (avoid duplicates by ID)
      const existingContracts = this.getAllContracts(vendorEmail)
      const existingIds = new Set(existingContracts.map((c) => c.id))

      const newContracts = validContracts.filter((contract: any) => !existingIds.has(contract.id))

      const allContracts = [...existingContracts, ...newContracts]

      if (this.safeSetItem(`contracts_${vendorEmail}`, JSON.stringify(allContracts))) {
        return {
          success: true,
          message: `Successfully imported ${newContracts.length} contracts`,
          imported: newContracts.length,
        }
      } else {
        return { success: false, message: "Failed to save imported data", imported: 0 }
      }
    } catch (error) {
      return { success: false, message: "Invalid JSON format", imported: 0 }
    }
  }
}
