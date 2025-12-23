// User role constants
export const USER_ROLES = {
  DIRECTOR: 'DIRECTOR',
  ADMIN: 'ADMIN', 
  MEMBER: 'MEMBER'
} as const

// Client status constants
export const CLIENT_STATUS = {
  LEAD: 'LEAD',
  ACTIVE: 'ACTIVE',
  CHURNED: 'CHURNED',
  PROSPECT: 'PROSPECT'
} as const

// Update type constants
export const UPDATE_TYPES = {
  GENERAL: 'GENERAL',
  CLIENT_WIN: 'CLIENT_WIN',
  CLIENT_UPDATE: 'CLIENT_UPDATE',
  PRODUCT_LAUNCH: 'PRODUCT_LAUNCH',
  MILESTONE: 'MILESTONE'
} as const

// Invitation status constants
export const INVITATION_STATUS = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED'
} as const

// Status labels for UI
export const CLIENT_STATUS_LABELS = {
  [CLIENT_STATUS.LEAD]: 'Lead',
  [CLIENT_STATUS.ACTIVE]: 'Active',
  [CLIENT_STATUS.CHURNED]: 'Churned',
  [CLIENT_STATUS.PROSPECT]: 'Prospect'
}

export const USER_ROLE_LABELS = {
  [USER_ROLES.DIRECTOR]: 'Director',
  [USER_ROLES.ADMIN]: 'Admin',
  [USER_ROLES.MEMBER]: 'Member'
}

export const UPDATE_TYPE_LABELS = {
  [UPDATE_TYPES.GENERAL]: 'General',
  [UPDATE_TYPES.CLIENT_WIN]: 'Client Win',
  [UPDATE_TYPES.CLIENT_UPDATE]: 'Client Update',
  [UPDATE_TYPES.PRODUCT_LAUNCH]: 'Product Launch',
  [UPDATE_TYPES.MILESTONE]: 'Milestone'
}