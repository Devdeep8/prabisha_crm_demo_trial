import { db } from '@/lib/db'
import type { User, Prisma } from '@prisma/client'
import bcrypt from 'bcryptjs'

export interface CreateUserData {
  email: string
  name: string
  password: string
  role?: string
  organizationId: string
}

export interface UpdateUserData {
  name?: string
  email?: string
  role?: string
  isActive?: boolean
}

class UserService {
  async getUsers(organizationId: string): Promise<User[]> {
    return await db.user.findMany({
      where: { organizationId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: { createdAt: 'desc' }
    })
  }

  async getUser(id: string, organizationId: string): Promise<User | null> {
    return await db.user.findFirst({
      where: { id, organizationId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true
      }
    })
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return await db.user.findUnique({
      where: { email },
      include: {
        organization: {
          select: { id: true, name: true, domain: true }
        }
      }
    })
  }

  async createUser(data: CreateUserData): Promise<User> {
    const passwordHash = await bcrypt.hash(data.password, 10)
    
    return await db.user.create({
      data: {
        email: data.email,
        name: data.name,
        passwordHash,
        role: data.role || 'MEMBER',
        organizationId: data.organizationId
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true
      }
    })
  }

  async updateUser(id: string, data: UpdateUserData, organizationId: string): Promise<User> {
    return await db.user.update({
      where: { id, organizationId },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true
      }
    })
  }

  async updatePassword(id: string, newPassword: string): Promise<void> {
    const passwordHash = await bcrypt.hash(newPassword, 10)
    
    await db.user.update({
      where: { id },
      data: { passwordHash }
    })
  }

  async deleteUser(id: string, organizationId: string): Promise<void> {
    await db.user.delete({
      where: { id, organizationId }
    })
  }

  async updateLastLogin(id: string): Promise<void> {
    await db.user.update({
      where: { id },
      data: { lastLoginAt: new Date() }
    })
  }

  async verifyPassword(email: string, password: string): Promise<User | null> {
    const user = await db.user.findUnique({
      where: { email },
      include: {
        organization: true
      }
    })

    if (!user || !user.isActive) {
      return null
    }

    const isValid = await bcrypt.compare(password, user.passwordHash)
    if (!isValid) {
      return null
    }

    // Update last login
    await this.updateLastLogin(user.id)

    return user
  }
}

export const userService = new UserService()