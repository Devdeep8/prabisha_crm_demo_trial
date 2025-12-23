import { db } from './db'
import type { User, Organization } from '@prisma/client'

export interface AuthUser {
  id: string
  email: string
  name: string
  role: string
  organizationId: string
  organization: Organization
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  // This would typically use session management like NextAuth
  // For now, returning null to be implemented with proper auth
  return null
}

export async function requireAuth(): Promise<AuthUser> {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Authentication required')
  }
  return user
}

export function hasPermission(user: AuthUser, requiredRole: string): boolean {
  const roleHierarchy = {
    'DIRECTOR': 3,
    'ADMIN': 2,
    'MEMBER': 1
  }
  
  const userLevel = roleHierarchy[user.role as keyof typeof roleHierarchy] || 0
  const requiredLevel = roleHierarchy[requiredRole as keyof typeof roleHierarchy] || 0
  
  return userLevel >= requiredLevel
}