import { hasPermission } from './auth'
import { USER_ROLES } from './constants'

export function canManageUsers(userRole: string): boolean {
  return hasPermission({ role: userRole } as any, USER_ROLES.ADMIN)
}

export function canManageOrganization(userRole: string): boolean {
  return hasPermission({ role: userRole } as any, USER_ROLES.DIRECTOR)
}

export function canManageClients(userRole: string): boolean {
  return hasPermission({ role: userRole } as any, USER_ROLES.MEMBER)
}

export function canManageProducts(userRole: string): boolean {
  return hasPermission({ role: userRole } as any, USER_ROLES.ADMIN)
}

export function canViewAllUpdates(userRole: string): boolean {
  return hasPermission({ role: userRole } as any, USER_ROLES.MEMBER)
}

export function canInviteUsers(userRole: string): boolean {
  return hasPermission({ role: userRole } as any, USER_ROLES.ADMIN)
}