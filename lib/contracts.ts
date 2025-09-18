export interface Contract {
  id: string
  clientName: string
  eventDate: string
  eventVenue: string
  servicePackage: string
  contractContent: string
  status: "draft" | "signed"
  createdAt: string
  updatedAt: string
  vendorEmail: string
  signature?: string
}

export interface ServicePackage {
  value: string
  label: string
  price?: string
}

export const SERVICE_PACKAGES: Record<string, ServicePackage[]> = {
  photographer: [
    { value: "basic", label: "Basic Package - 4 hours", price: "$800" },
    { value: "standard", label: "Standard Package - 6 hours", price: "$1,200" },
    { value: "premium", label: "Premium Package - 8 hours + engagement", price: "$2,000" },
    { value: "custom", label: "Custom Package", price: "Quote" },
  ],
  caterer: [
    { value: "cocktail", label: "Cocktail Reception - 50 guests", price: "$1,500" },
    { value: "plated", label: "Plated Dinner - 100 guests", price: "$4,500" },
    { value: "buffet", label: "Buffet Style - 150 guests", price: "$3,800" },
    { value: "custom", label: "Custom Menu", price: "Quote" },
  ],
  florist: [
    { value: "bridal", label: "Bridal Bouquet + Boutonniere", price: "$200" },
    { value: "ceremony", label: "Ceremony Arrangements", price: "$800" },
    { value: "reception", label: "Reception Centerpieces", price: "$1,200" },
    { value: "full", label: "Full Wedding Package", price: "$2,500" },
  ],
}

import { StorageManager } from "./storage"

export function getContracts(vendorEmail: string): Contract[] {
  return StorageManager.getAllContracts(vendorEmail)
}

export function saveContract(contract: Contract): boolean {
  if (!StorageManager.validateContractData(contract)) {
    console.error("Invalid contract data:", contract)
    return false
  }

  const contracts = getContracts(contract.vendorEmail)
  const existingIndex = contracts.findIndex((c) => c.id === contract.id)

  if (existingIndex >= 0) {
    contracts[existingIndex] = { ...contract, updatedAt: new Date().toISOString() }
  } else {
    contracts.push(contract)
  }

  return StorageManager.safeSetItem(`contracts_${contract.vendorEmail}`, JSON.stringify(contracts))
}

export function deleteContract(contractId: string, vendorEmail: string): boolean {
  const contracts = getContracts(vendorEmail)
  const filtered = contracts.filter((c) => c.id !== contractId)
  return StorageManager.safeSetItem(`contracts_${vendorEmail}`, JSON.stringify(filtered))
}

export function generateContractId(): string {
  return `contract_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}
