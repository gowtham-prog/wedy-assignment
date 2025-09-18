export type VendorRole = "photographer" | "caterer" | "florist"

export interface User {
  email: string
  role: VendorRole
}

// Hardcoded test accounts as specified
const TEST_ACCOUNTS: Record<string, VendorRole> = {
  "photographer@test.com": "photographer",
  "caterer@test.com": "caterer",
  "florist@test.com": "florist",
}

const TEST_PASSWORD = "password123"

export function validateLogin(email: string, password: string): User | null {
  if (password !== TEST_PASSWORD) {
    return null
  }

  const role = TEST_ACCOUNTS[email]
  if (!role) {
    return null
  }

  return { email, role }
}

export function saveUser(user: User): void {
  localStorage.setItem("vendor_user", JSON.stringify(user))
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null

  const stored = localStorage.getItem("vendor_user")
  if (!stored) return null

  try {
    return JSON.parse(stored)
  } catch {
    return null
  }
}

export function logout(): void {
  localStorage.removeItem("vendor_user")
}

export function getRoleDisplayName(role: VendorRole): string {
  const names = {
    photographer: "Photographer",
    caterer: "Caterer",
    florist: "Florist",
  }
  return names[role]
}
